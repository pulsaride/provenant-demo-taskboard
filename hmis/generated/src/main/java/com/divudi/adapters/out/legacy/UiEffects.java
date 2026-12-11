package com.divudi.adapters.out.legacy;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import jakarta.faces.application.FacesMessage;
import org.springframework.web.context.request.ServletRequestAttributes;
import java.io.IOException;

/*
 * UI effects recorder (engine-authored, listed in reserved_to_emitter.engine_files
 * of modernization-contract.json, RFC-027 amendment 13; not patchable).
 *
 * Replaces PrimeFaces.current() in a retained page-command body. The calls it
 * accepts record what the legacy asked the client to do; the endpoint of the
 * command answers them in a CommandAnswer and the client performs them.
 * current() outside a request throws IllegalStateException.
 */
public final class UiEffects {

    private static final String ATTRIBUTE = UiEffects.class.getName() + ".current";

    /** A dialog the client opens: the outcome (view id) and its parameters. */
    public record Open(String outcome, Map<String, List<String>> params) {}

    /** A dialog the client closes, with the value handed back to its opener. */
    public record Close(String value) {}

    /** A message the command queued: the client id (null: global), severity code, summary and detail. */
    public record Message(String clientId, String severity, String summary, String detail) {}

    private Open open;
    private Close close;
    private final List<String> updates = new ArrayList<>();
    private final List<Message> messages = new ArrayList<>();
    private final Dialog dialog = new Dialog();
    private final Ajax ajax = new Ajax();

    private UiEffects() {}

    /** The recorder of the current request. */
    public static UiEffects current() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes == null) {
            throw new IllegalStateException("UiEffects.current() was called outside a request");
        }
        Object existing = attributes.getAttribute(ATTRIBUTE, RequestAttributes.SCOPE_REQUEST);
        if (existing instanceof UiEffects effects) {
            return effects;
        }
        UiEffects created = new UiEffects();
        attributes.setAttribute(ATTRIBUTE, created, RequestAttributes.SCOPE_REQUEST);
        return created;
    }

    public Dialog dialog() {
        return dialog;
    }

    public Ajax ajax() {
        return ajax;
    }

    /** The dialog to open, or null. */
    public Open open() {
        return open;
    }

    /** The dialog to close, or null. */
    public Close close() {
        return close;
    }

    /** The client ids to re-render, in the order they were recorded. */
    public List<String> updates() {
        return List.copyOf(updates);
    }

    /** The messages queued so far, in order, then those the endpoint adds. */
    public List<Message> messages(Message... queuedByTheEndpoint) {
        List<Message> all = new ArrayList<>(messages);
        all.addAll(List.of(queuedByTheEndpoint));
        return List.copyOf(all);
    }

    /** FacesContext.addMessage(clientId, message): the severity code is the ordinal of the message's. */
    public void addMessage(String clientId, FacesMessage message) {
        String[] codes = {"INFO", "WARN", "ERROR", "FATAL"};
        FacesMessage.Severity severity = message.getSeverity();
        int ordinal = severity == null ? 0 : severity.getOrdinal();
        messages.add(new Message(
                clientId, codes[Math.min(Math.max(ordinal, 0), codes.length - 1)],
                message.getSummary(), message.getDetail()));
    }

    private boolean invalid;

    /** The validator's failure: the message queued for the component, and the request marked invalid. */
    public void invalid(String clientId, FacesMessage message) {
        addMessage(clientId, message);
        invalid = true;
    }

    /** Whether a validator marked its component invalid in this request. */
    public boolean validationFailed() {
        return invalid;
    }

    /** The view id of the screen that made the request; absent, as the legacy view root was null. */
    public String viewId() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes instanceof ServletRequestAttributes servlet) {
            String value = servlet.getRequest().getHeader("X-Provenant-View-Id");
            if (value != null && !value.isEmpty()) {
                return value;
            }
        }
        throw new IllegalStateException("UiEffects.current().viewId() was called without the X-Provenant-View-Id header");
    }

    /** Whether the screen sent its view id: the legacy view root was present. */
    public boolean hasViewId() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes instanceof ServletRequestAttributes servlet) {
            String value = servlet.getRequest().getHeader("X-Provenant-View-Id");
            return value != null && !value.isEmpty();
        }
        return false;
    }

    /** ExternalContext.getRequest(): the current HttpServletRequest. */
    public Object request() {
        return ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest();
    }

    /** ExternalContext.getSession(create): HttpServletRequest.getSession(create) of the current request. */
    public Object session(boolean create) {
        return ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes())
                .getRequest().getSession(create);
    }

    private final List<String> redirects = new ArrayList<>();

    /** ExternalContext.redirect(path): the path after the context path, recorded; no 302 is sent. */
    public void redirect(String path) throws IOException {
        redirects.add(path);
    }

    /** The redirects recorded so far, in order. */
    public List<String> redirects() {
        return List.copyOf(redirects);
    }

    /** The view to navigate to when the one recorded redirect is `literal`; else null. */
    public String redirectView(String literal, String view) {
        return redirects.size() == 1 && redirects.get(0).equals(literal) ? view : null;
    }

    /** FacesContext.responseComplete(): nothing to skip, the endpoint renders no view. */
    public void responseComplete() {}

    /** Whether a servlet request is bound to the thread: the legacy FacesContext was not null. */
    public static boolean requestBound() {
        return RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes;
    }

    /** FacesContext.getMessageList().isEmpty(): no message queued so far in this request. */
    public boolean messageListEmpty() {
        return messages.isEmpty();
    }

    /** A dialog widget the client shows or hides: the widget variable and the direction. */
    public record Widget(String widget, boolean show) {}

    private final List<Widget> widgets = new ArrayList<>();

    /** PF('widget').show() or .hide() of a dialog the screen places, recorded in call order. */
    public void dialogWidget(String widget, boolean show) {
        widgets.add(new Widget(widget, show));
    }

    /** The dialog widgets to show or hide, in the order they were recorded. */
    public List<Widget> widgets() {
        return List.copyOf(widgets);
    }

    /** PrimeFaces.current().dialog(). */
    public final class Dialog {
        /** The options map is not carried: the client hosts every dialog the same way. */
        public void openDynamic(
                String outcome, Map<String, Object> options, Map<String, List<String>> params) {
            open = new Open(outcome, params == null ? Map.of() : Map.copyOf(params));
        }

        public void closeDynamic(Object value) {
            close = new Close(value == null ? null : String.valueOf(value));
        }
    }

    /** PrimeFaces.current().ajax(). */
    public final class Ajax {
        public void update(String... ids) {
            updates.addAll(List.of(ids));
        }
    }
}
