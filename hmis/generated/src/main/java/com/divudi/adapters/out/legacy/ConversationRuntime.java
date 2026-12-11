package com.divudi.adapters.out.legacy;

import jakarta.enterprise.context.BusyConversationException;
import jakarta.enterprise.context.Conversation;
import jakarta.enterprise.context.NonexistentConversationException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.WriteListener;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpServletResponseWrapper;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpSessionBindingEvent;
import jakarta.servlet.http.HttpSessionBindingListener;
import java.io.IOException;
import java.io.PrintWriter;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.ReentrantLock;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectFactory;
import org.springframework.beans.factory.config.BeanFactoryPostProcessor;
import org.springframework.beans.factory.config.Scope;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Conversation runtime (engine-authored, listed in reserved_to_emitter.engine_files
 * of modernization-contract.json; not patchable). It gives the beans of the
 * legacy @ConversationScoped the CDI 6.7.4 lifecycle:
 *
 * - a request starts with a transient conversation unless it carries the id of
 *   a long-running one (query parameter "cid" or header "X-Provenant-Cid");
 * - begin() makes the conversation long-running (kept in the HTTP session
 *   under a generated id), end() marks it transient, and a transient
 *   conversation, with the beans created in it, ends with its request;
 * - begin() on a long-running and end() on a transient conversation throw
 *   IllegalStateException;
 * - an id that names no conversation (ended, expired, unknown) associates the
 *   request with a transient one, and the first access to the scope throws
 *   NonexistentConversationException;
 * - a long-running conversation expires after its timeout without a request
 *   (default: property provenant.conversation.timeout-ms, milliseconds, 0 or less is no expiry);
 *   expiry is evaluated when the id is looked up and by a sweep over the
 *   session's conversations at the end of every request, which destroys the
 *   beans of the expired ones (Weld's cleanUpConversationMap);
 * - CDI 6.7.4: requests of one long-running conversation are serialised, and
 *   one that cannot take the conversation within the property
 *   provenant.conversation.concurrent-access-timeout-ms (milliseconds) fails with BusyConversationException;
 * - a request that carries the flow id (query parameter "jffi" or
 *   header "X-Provenant-Flow") begins a long-running conversation tagged with
 *   that flow; requireFlow and flowTransition are what the generated
 *   controller calls around a flow-scoped bean (JSF 2.2 section 7.5);
 * - DELETE /api/_conversation/{cid} ends a view conversation (204, idempotent).
 *
 * The response carries the id of the conversation the request ended in, or an
 * empty value when it is transient, in the header "X-Provenant-Cid", for any request
 * that carried an id or used the conversation.
 */
@Configuration(proxyBeanMethods = false)
public class ConversationRuntime {

    private static final Logger LOG = LoggerFactory.getLogger(ConversationRuntime.class);
    static final String HEADER = "X-Provenant-Cid";
    static final String QUERY_PARAMETER = "cid";
    static final String FLOW_HEADER = "X-Provenant-Flow";
    static final String FLOW_QUERY_PARAMETER = "jffi";
    private static final String STATE_ATTRIBUTE = ConversationRuntime.class.getName() + ".state";
    private static final String REGISTRY_ATTRIBUTE = ConversationRuntime.class.getName() + ".registry";

    /** The beans of one conversation. */
    static final class Store {
        private final Map<String, Object> beans = new LinkedHashMap<>();
        private final Map<String, Runnable> destruction = new LinkedHashMap<>();
        /** Null while the conversation is transient. */
        private String id;
        private long timeoutMs;
        private long lastAccessNanos = System.nanoTime();
        /** CDI 6.7.4: one request at a time in a long-running conversation. */
        final ReentrantLock lock = new ReentrantLock();
        /** The flow the conversation was begun for; null for any other conversation. */
        String flowId;

        Store(long timeoutMs) {
            this.timeoutMs = timeoutMs;
        }

        synchronized boolean isTransient() {
            return id == null;
        }

        synchronized void touch() {
            lastAccessNanos = System.nanoTime();
        }

        synchronized boolean expired() {
            return timeoutMs > 0 && (System.nanoTime() - lastAccessNanos) / 1_000_000L > timeoutMs;
        }

        /**
         * Runs the destruction callbacks in the order the beans were created.
         * They run with this (by then transient) conversation as the current one,
         * whatever the calling request is: a callback that ends it meets the
         * IllegalStateException of CDI 6.7.4, which is caught and logged.
         */
        void destroy() {
            List<Runnable> callbacks;
            synchronized (this) {
                callbacks = new ArrayList<>(destruction.values());
                beans.clear();
                destruction.clear();
            }
            RequestState previous = CURRENT.get();
            RequestState own = new RequestState(null, null, 0);
            own.store = this;
            own.touched = true;
            CURRENT.set(own);
            try {
                for (Runnable callback : callbacks) {
                    try {
                        callback.run();
                    } catch (RuntimeException failure) {
                        LOG.warn("a conversation-scoped bean failed while it was destroyed", failure);
                    }
                }
            } finally {
                if (previous == null) {
                    CURRENT.remove();
                } else {
                    CURRENT.set(previous);
                }
            }
        }
    }

    /** The long-running conversations of one HTTP session. */
    static final class Registry implements HttpSessionBindingListener {
        private final Map<String, Store> stores = new ConcurrentHashMap<>();
        private final AtomicLong sequence = new AtomicLong();

        String nextId() {
            String id;
            do {
                id = Long.toString(sequence.incrementAndGet());
            } while (stores.containsKey(id));
            return id;
        }

        /** The live conversation of that id; an expired one is destroyed and absent. */
        Store find(String id) {
            Store store = stores.get(id);
            if (store != null && store.expired()) {
                stores.remove(id);
                synchronized (store) {
                    store.id = null;
                    store.flowId = null;
                }
                store.destroy();
                return null;
            }
            return store;
        }

        /** Destroys the expired conversations other than `current` (Weld: cleanUpConversationMap). */
        void sweep(Store current) {
            for (Map.Entry<String, Store> entry : new ArrayList<>(stores.entrySet())) {
                Store store = entry.getValue();
                if (store == current || !store.expired() || !store.lock.tryLock()) {
                    continue;
                }
                try {
                    if (stores.remove(entry.getKey(), store)) {
                        synchronized (store) {
                            store.id = null;
                            store.flowId = null;
                        }
                        store.destroy();
                    }
                } finally {
                    store.lock.unlock();
                }
            }
        }

        @Override
        public void valueUnbound(HttpSessionBindingEvent event) {
            List<Store> all = new ArrayList<>(stores.values());
            stores.clear();
            for (Store store : all) {
                synchronized (store) {
                    store.id = null;
                    store.flowId = null;
                }
                store.destroy();
            }
        }
    }

    /** What one request knows about its conversation. */
    static final class RequestState {
        final Registry registryOrNull;
        final HttpServletRequest request;
        final long defaultTimeoutMs;
        Store store;
        /** The id the request carried when no conversation has it. */
        String unknownId;
        boolean touched;
        boolean carriedId;
        /** The store whose lock this request holds, if any. */
        Store locked;
        long concurrentAccessMs;

        RequestState(HttpServletRequest request, Registry registryOrNull, long defaultTimeoutMs) {
            this.request = request;
            this.registryOrNull = registryOrNull;
            this.defaultTimeoutMs = defaultTimeoutMs;
        }

        Registry registry() {
            HttpSession session = request.getSession(true);
            synchronized (session) {
                Object found = session.getAttribute(REGISTRY_ATTRIBUTE);
                if (found instanceof Registry registry) {
                    return registry;
                }
                Registry created = new Registry();
                session.setAttribute(REGISTRY_ATTRIBUTE, created);
                return created;
            }
        }

        /** Takes the lock of a long-running conversation for this request (CDI 6.7.4). */
        void lock(Store target, long waitMs) {
            if (locked == target) {
                return;
            }
            boolean taken;
            try {
                taken = target.lock.tryLock(waitMs, TimeUnit.MILLISECONDS);
            } catch (InterruptedException interrupted) {
                Thread.currentThread().interrupt();
                taken = false;
            }
            if (!taken) {
                throw new BusyConversationException(
                        "the conversation " + target.id + " is used by another request");
            }
            locked = target;
        }

        void unlock() {
            if (locked != null) {
                locked.lock.unlock();
                locked = null;
            }
        }

        /** The value of the response header, or null when the request left the header alone. */
        String headerValue() {
            if (!touched && !carriedId) {
                return null;
            }
            String id = store.id;
            return id == null ? "" : id;
        }
    }

    /** The state of the request the filter is serving on this thread. */
    private static final ThreadLocal<RequestState> CURRENT = new ThreadLocal<>();

    private static RequestState state() {
        RequestState current = CURRENT.get();
        if (current != null) {
            return current;
        }
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        Object found = attributes == null
                ? null
                : attributes.getAttribute(STATE_ATTRIBUTE, RequestAttributes.SCOPE_REQUEST);
        if (found instanceof RequestState state) {
            return state;
        }
        throw new IllegalStateException("no conversation context: the code runs outside an HTTP request");
    }

    /** The scope "conversation". */
    static final class ConversationScope implements Scope {
        private static RequestState active() {
            RequestState state = state();
            if (state.unknownId != null) {
                throw new NonexistentConversationException(
                        "no conversation has the id " + state.unknownId);
            }
            state.touched = true;
            return state;
        }

        @Override
        public Object get(String name, ObjectFactory<?> objectFactory) {
            Store store = active().store;
            synchronized (store) {
                Object bean = store.beans.get(name);
                if (bean == null) {
                    bean = objectFactory.getObject();
                    store.beans.put(name, bean);
                }
                return bean;
            }
        }

        @Override
        public Object remove(String name) {
            Store store = active().store;
            synchronized (store) {
                store.destruction.remove(name);
                return store.beans.remove(name);
            }
        }

        @Override
        public void registerDestructionCallback(String name, Runnable callback) {
            Store store = active().store;
            synchronized (store) {
                store.destruction.put(name, callback);
            }
        }

        @Override
        public Object resolveContextualObject(String key) {
            return null;
        }

        @Override
        public String getConversationId() {
            return state().store.id;
        }
    }

    /** The CDI Conversation of the current request. */
    static final class RequestConversation implements Conversation {
        @Override
        public void begin() {
            RequestState state = state();
            state.touched = true;
            Store store = state.store;
            synchronized (store) {
                if (store.id != null) {
                    throw new IllegalStateException(
                            "begin() on a long-running conversation (id " + store.id + ")");
                }
                Registry registry = state.registry();
                store.id = registry.nextId();
                state.lock(store, 0);
                registry.stores.put(store.id, store);
            }
            store.touch();
        }

        @Override
        public void begin(String id) {
            if (id == null) {
                begin();
                return;
            }
            RequestState state = state();
            state.touched = true;
            Store store = state.store;
            synchronized (store) {
                if (store.id != null) {
                    throw new IllegalStateException(
                            "begin(id) on a long-running conversation (id " + store.id + ")");
                }
                Registry registry = state.registry();
                if (registry.find(id) != null) {
                    throw new IllegalArgumentException("a conversation has the id " + id);
                }
                store.id = id;
                state.lock(store, 0);
                registry.stores.put(id, store);
            }
            store.touch();
        }

        @Override
        public void end() {
            RequestState state = state();
            state.touched = true;
            Store store = state.store;
            synchronized (store) {
                if (store.id == null) {
                    throw new IllegalStateException("end() on a transient conversation");
                }
                state.registry().stores.remove(store.id);
                store.id = null;
                store.flowId = null;
            }
        }

        @Override
        public String getId() {
            return state().store.id;
        }

        @Override
        public long getTimeout() {
            Store store = state().store;
            synchronized (store) {
                return store.timeoutMs;
            }
        }

        @Override
        public void setTimeout(long milliseconds) {
            Store store = state().store;
            synchronized (store) {
                store.timeoutMs = milliseconds;
            }
        }

        @Override
        public boolean isTransient() {
            return state().store.isTransient();
        }
    }

    /** Reads the id from the request, restores or creates the conversation, writes the id back. */
    static final class ConversationFilter extends OncePerRequestFilter {
        private final long defaultTimeoutMs;
        private final long concurrentAccessMs;

        ConversationFilter(long defaultTimeoutMs, long concurrentAccessMs) {
            this.defaultTimeoutMs = defaultTimeoutMs;
            this.concurrentAccessMs = concurrentAccessMs;
        }

        @Override
        protected void doFilterInternal(
                HttpServletRequest request, HttpServletResponse response, FilterChain chain)
                throws ServletException, IOException {
            HttpSession session = request.getSession(false);
            Object registry = session == null ? null : session.getAttribute(REGISTRY_ATTRIBUTE);
            RequestState state = new RequestState(
                    request, registry instanceof Registry found ? found : null, defaultTimeoutMs);
            state.concurrentAccessMs = concurrentAccessMs;
            String id = requestedId(request);
            Store restored = null;
            if (id != null) {
                state.carriedId = true;
                restored = state.registryOrNull == null ? null : state.registryOrNull.find(id);
                if (restored == null) {
                    state.unknownId = id;
                }
            }
            state.store = restored != null ? restored : new Store(defaultTimeoutMs);
            request.setAttribute(STATE_ATTRIBUTE, state);
            RequestState outer = CURRENT.get();
            CURRENT.set(state);
            StampingResponse stamping = new StampingResponse(response, state);
            try {
                if (restored != null) {
                    state.lock(restored, concurrentAccessMs);
                    restored.touch();
                }
                beginFlow(request, state);
                chain.doFilter(request, stamping);
            } finally {
                try {
                    stamping.stamp();
                    finish(state);
                } finally {
                    state.unlock();
                    if (outer == null) {
                        CURRENT.remove();
                    } else {
                        CURRENT.set(outer);
                    }
                }
            }
        }

        /** A request that carries the flow id begins the long-running conversation of that flow. */
        private void beginFlow(HttpServletRequest request, RequestState state) {
            String flow = requestedParameter(request, FLOW_QUERY_PARAMETER, FLOW_HEADER);
            if (flow == null || state.unknownId != null || flow.equals(state.store.flowId)) {
                return;
            }
            // Entering a flow from another conversation (or none) opens a conversation of its own.
            state.unlock();
            Store store = new Store(defaultTimeoutMs);
            state.store = store;
            state.touched = true;
            synchronized (store) {
                Registry registry = state.registry();
                store.id = registry.nextId();
                store.flowId = flow;
                state.lock(store, 0);
                registry.stores.put(store.id, store);
            }
            store.touch();
        }

        /**
         * A conversation still transient at the end of its request ends with it; the
         * expired conversations of the session are destroyed (CDI cleanUpConversationMap).
         */
        private static void finish(RequestState state) {
            Store store = state.store;
            if (store.isTransient()) {
                store.destroy();
            } else {
                store.touch();
            }
            Registry registry = state.registryOrNull;
            if (registry == null && state.request != null) {
                HttpSession session = state.request.getSession(false);
                Object found = session == null ? null : session.getAttribute(REGISTRY_ATTRIBUTE);
                registry = found instanceof Registry created ? created : null;
            }
            if (registry != null) {
                registry.sweep(store);
            }
        }

        private static String requestedId(HttpServletRequest request) {
            return requestedParameter(request, QUERY_PARAMETER, HEADER);
        }

        private static String requestedParameter(
                HttpServletRequest request, String parameter, String headerName) {
            String query = request.getQueryString();
            if (query != null) {
                for (String pair : query.split("&")) {
                    int equals = pair.indexOf('=');
                    String key = equals < 0 ? pair : pair.substring(0, equals);
                    if (parameter.equals(URLDecoder.decode(key, StandardCharsets.UTF_8))) {
                        String value = equals < 0
                                ? ""
                                : URLDecoder.decode(pair.substring(equals + 1), StandardCharsets.UTF_8);
                        return value.isBlank() ? null : value;
                    }
                }
            }
            String header = request.getHeader(headerName);
            return header == null || header.isBlank() ? null : header;
        }
    }

    /** Writes the header before the response is committed, whichever call commits it. */
    static final class StampingResponse extends HttpServletResponseWrapper {
        private final RequestState state;

        StampingResponse(HttpServletResponse response, RequestState state) {
            super(response);
            this.state = state;
        }

        void stamp() {
            if (isCommitted()) {
                return;
            }
            String value = state.headerValue();
            if (value != null) {
                super.setHeader(HEADER, value);
            }
        }

        @Override
        public void flushBuffer() throws IOException {
            stamp();
            super.flushBuffer();
        }

        @Override
        public void sendError(int status) throws IOException {
            stamp();
            super.sendError(status);
        }

        @Override
        public void sendError(int status, String message) throws IOException {
            stamp();
            super.sendError(status, message);
        }

        @Override
        public void sendRedirect(String location) throws IOException {
            stamp();
            super.sendRedirect(location);
        }

        @Override
        public PrintWriter getWriter() throws IOException {
            stamp();
            return super.getWriter();
        }

        @Override
        public ServletOutputStream getOutputStream() throws IOException {
            ServletOutputStream target = super.getOutputStream();
            return new ServletOutputStream() {
                @Override
                public void write(int b) throws IOException {
                    stamp();
                    target.write(b);
                }

                @Override
                public void write(byte[] b, int off, int len) throws IOException {
                    stamp();
                    target.write(b, off, len);
                }

                @Override
                public void flush() throws IOException {
                    stamp();
                    target.flush();
                }

                @Override
                public void close() throws IOException {
                    stamp();
                    target.close();
                }

                @Override
                public boolean isReady() {
                    return target.isReady();
                }

                @Override
                public void setWriteListener(WriteListener listener) {
                    target.setWriteListener(listener);
                }
            };
        }
    }

    /**
     * The generated controller calls this before it serves a view-conversation bean
     * (a stateful `@ViewScoped` bean lives as long as its view: the conversation begins
     * with the first call, the client ends it with DELETE /api/_conversation/{cid}).
     */
    public static void ensureViewConversation() {
        RequestState state = state();
        if (state.unknownId != null) {
            throw new NonexistentConversationException("no conversation has the id " + state.unknownId);
        }
        state.touched = true;
        if (state.store.isTransient()) {
            new RequestConversation().begin();
        }
    }

    /**
     * The generated controller calls this before a call on a flow-scoped bean: outside
     * the flow the bean cannot be created (JSF throws), which is a 500 here.
     */
    public static void requireFlow(String flowId) {
        RequestState state = state();
        if (state.unknownId != null) {
            throw new NonexistentConversationException("no conversation has the id " + state.unknownId);
        }
        state.touched = true;
        Store store = state.store;
        if (store.isTransient() || !flowId.equals(store.flowId)) {
            throw new IllegalStateException("the flow " + flowId + " is not active in this request");
        }
    }

    /**
     * After a String action of a flow-scoped bean: the flow ends when the outcome is the
     * id of a flow-return, or names a view outside the flow (JSF 2.2 section 7.5.3: the
     * flow is exited on navigation out of it). A null outcome stays on the view; the
     * EL from-outcome of a flow-return is never evaluated.
     */
    public static void flowTransition(
            String flowId, String outcome, String currentViewDir, Set<String> views, Set<String> returns) {
        if (outcome == null) {
            return;
        }
        int query = outcome.indexOf('?');
        String target = (query < 0 ? outcome : outcome.substring(0, query)).trim();
        if (target.isEmpty()) {
            return;
        }
        boolean leaves;
        if (returns.contains(target)) {
            leaves = true;
        } else {
            String view = target.endsWith(".xhtml") ? target : target + ".xhtml";
            if (!view.startsWith("/")) {
                view = currentViewDir + "/" + view;
            }
            leaves = !views.contains(view);
        }
        if (leaves) {
            endCurrent(flowId);
        }
    }

    private static void endCurrent(String flowId) {
        RequestState state = state();
        Store store = state.store;
        synchronized (store) {
            if (store.id == null || !flowId.equals(store.flowId)) {
                return;
            }
            state.registry().stores.remove(store.id);
            store.id = null;
            store.flowId = null;
        }
    }

    /** Ends a view conversation when the client leaves the view. */
    @RestController
    public static class ConversationEndpoint {
        @DeleteMapping("/api/_conversation/{cid}")
        public ResponseEntity<Void> end(@PathVariable String cid, HttpServletRequest request) {
            HttpSession session = request.getSession(false);
            Object found = session == null ? null : session.getAttribute(REGISTRY_ATTRIBUTE);
            if (found instanceof Registry registry) {
                Store store = registry.stores.remove(cid);
                if (store != null) {
                    synchronized (store) {
                        store.id = null;
                        store.flowId = null;
                    }
                    store.destroy();
                }
            }
            return ResponseEntity.noContent().build();
        }
    }

    @Bean
    static BeanFactoryPostProcessor provenantConversationScope() {
        return beanFactory -> beanFactory.registerScope("conversation", new ConversationScope());
    }

    @Bean
    Conversation provenantConversation() {
        return new RequestConversation();
    }

    @Bean
    FilterRegistrationBean<ConversationFilter> provenantConversationFilter(
            @org.springframework.beans.factory.annotation.Value("${provenant.conversation.timeout-ms:600000}")
                    long timeoutMs,
            @org.springframework.beans.factory.annotation.Value("${provenant.conversation.concurrent-access-timeout-ms:1000}")
                    long concurrentAccessMs) {
        FilterRegistrationBean<ConversationFilter> registration =
                new FilterRegistrationBean<>(new ConversationFilter(timeoutMs, concurrentAccessMs));
        registration.addUrlPatterns("/*");
        registration.setOrder(Ordered.HIGHEST_PRECEDENCE + 10);
        return registration;
    }
}
