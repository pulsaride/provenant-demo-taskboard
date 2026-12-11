package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.dataStructure.ItemQuantityAndValues;
import jakarta.persistence.CacheRetrieveMode;
import jakarta.persistence.CacheStoreMode;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import jakarta.persistence.NoResultException;
import jakarta.persistence.NonUniqueResultException;
import jakarta.persistence.Query;
import jakarta.persistence.TemporalType;
import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.ParameterExpression;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;

@Transactional(propagation = Propagation.REQUIRED)
public abstract class AbstractFacade<T> {

    public AbstractFacade(Class<T> entityClass) {
        this.entityClass = entityClass;
    }

    private static final Logger logger = Logger.getLogger(AbstractFacade.class.getName());

    private Class<T> entityClass;

    private static final int MAX_CAUSE_DEPTH = 10;

    private static final int MAX_MESSAGE_LENGTH = 1000;

    static final int MAX_INPUT_LENGTH = 4000;

    static final String TRUNCATED_MARKER = "\u2026[truncated]";

    private static final java.util.regex.Pattern WHITESPACE_PATTERN = java.util.regex.Pattern.compile("\\s+");

    private static final java.util.regex.Pattern BIND_PATTERN = java.util.regex.Pattern.compile("bind\\s*=>(?:\\s*\\[.*\\]|.*)",
                    java.util.regex.Pattern.DOTALL);

    private static final java.util.regex.Pattern CALL_PATTERN = java.util.regex.Pattern.compile("(^|\\s)Call:.*?(?=\\s*bind\\s*=>|\\sQuery:|\\z)",
                    java.util.regex.Pattern.DOTALL);

    private static final java.util.regex.Pattern QUERY_PATTERN = java.util.regex.Pattern.compile("(^|\\s)Query:.*?(?=\\s*bind\\s*=>|\\sCall:|\\z)",
                    java.util.regex.Pattern.DOTALL);

    private static final java.util.regex.Pattern QUOTED_VALUE_PATTERN = java.util.regex.Pattern.compile(
                    "(Duplicate entry |value: ?)'(?:.*?'(?= for (?:key|column)\\b)|[^']*+(?:'|\\z))",
                    java.util.regex.Pattern.DOTALL);

    private static final java.util.regex.Pattern JPQL_LITERAL_PATTERN = java.util.regex.Pattern.compile(
                    "'[^']*+(?:'(?![\\s),=<>!|]|$)[^']*+)*+'(?=[\\s),=<>!|]|$)");

    private void logSwallowedQueryFailure(String method, String jpql, Exception e) {
        if (e instanceof NoResultException) {
            return;
        }
        String entityName = entityClass == null ? "?" : entityClass.getSimpleName();
        logger.log(Level.SEVERE, "AbstractFacade." + method + " (" + entityName
                + ") query failed; returning an empty/default result. JPQL: " + sanitizedJpql(jpql)
                + " | Cause: " + sanitizedCauseChain(e));
    }

    static String sanitizedJpql(String jpql) {
        if (jpql == null) {
            return null;
        }
        try {
            boolean truncated = jpql.length() > MAX_INPUT_LENGTH;
            String input = truncated ? jpql.substring(0, MAX_INPUT_LENGTH) : jpql;
            String s = JPQL_LITERAL_PATTERN.matcher(input).replaceAll("'[redacted]'");
            if (s.replace("'[redacted]'", "").indexOf('\'') >= 0) {
                s = input.substring(0, input.indexOf('\'')) + "'[redacted]";
            }
            s = WHITESPACE_PATTERN.matcher(s).replaceAll(" ").trim();
            if (truncated) {
                s = s + TRUNCATED_MARKER;
            }
            return s.length() > MAX_MESSAGE_LENGTH ? s.substring(0, MAX_MESSAGE_LENGTH) + "..." : s;
        } catch (Throwable t) {
            return unloggable(t);
        }
    }

    static String unloggable(Throwable t) {
        return "[unloggable: " + (t == null ? "?" : t.getClass().getName()) + "]";
    }

    static String sanitizedCauseChain(Throwable t) {
        try {
            return describeCauseChain(t);
        } catch (Throwable e) {
            return unloggable(e);
        }
    }

    private static String describeCauseChain(Throwable t) {
        StringBuilder sb = new StringBuilder();
        Set<Throwable> seen = java.util.Collections.newSetFromMap(new java.util.IdentityHashMap<>());
        Throwable current = t;
        int depth = 0;
        while (current != null && depth < MAX_CAUSE_DEPTH && seen.add(current)) {
            if (depth > 0) {
                sb.append(" <- ");
            }
            sb.append(current.getClass().getName());
            String message = redactBoundValues(current.getMessage());
            if (message != null && !message.isEmpty()) {
                sb.append(": ").append(message);
            }
            current = current.getCause();
            depth++;
        }
        return sb.toString();
    }

    static String redactBoundValues(String message) {
        if (message == null) {
            return null;
        }
        try {
            return redactBoundValuesUnguarded(message);
        } catch (Throwable t) {
            return unloggable(t);
        }
    }

    private static String redactBoundValuesUnguarded(String message) {
        boolean truncated = message.length() > MAX_INPUT_LENGTH;
        if (truncated) {
            message = message.substring(0, MAX_INPUT_LENGTH);
        }
        String redacted = BIND_PATTERN.matcher(message).replaceAll("bind => [redacted]");
        redacted = CALL_PATTERN.matcher(redacted).replaceAll("$1Call: [redacted]");
        redacted = QUERY_PATTERN.matcher(redacted).replaceAll("$1Query: [redacted]");
        redacted = QUOTED_VALUE_PATTERN.matcher(redacted).replaceAll("$1'[redacted]'");
        StringBuilder sb = new StringBuilder();
        for (String line : redacted.split("\\r?\\n")) {
            String cleaned = line.trim();
            if (cleaned.isEmpty()) {
                continue;
            }
            if (sb.length() > 0) {
                sb.append(" / ");
            }
            sb.append(cleaned);
        }
        String result = sb.toString();
        if (truncated) {
            result = result + TRUNCATED_MARKER;
        }
        if (result.length() > MAX_MESSAGE_LENGTH) {
            result = result.substring(0, MAX_MESSAGE_LENGTH) + "...";
        }
        return result;
    }

    public void executeNativeSql(String sql) throws Exception {
        if (sql == null || sql.trim().isEmpty()) {
            throw new IllegalArgumentException("SQL statement cannot be null or empty");
        }

        try {
            // Execute the native SQL query
            Query query = getEntityManager().createNativeQuery(sql);

            // Check if this is a SELECT query
            String trimmedSql = sql.trim().toUpperCase();
            if (trimmedSql.startsWith("SELECT") || trimmedSql.startsWith("SHOW") ||
                trimmedSql.startsWith("DESCRIBE") || trimmedSql.startsWith("EXPLAIN")) {
                // For SELECT queries, execute and get results but don't return them
                // This allows SELECT statements to run without throwing "executeUpdate with result sets" error
                query.getResultList();
            } else {
                // For DML statements (INSERT, UPDATE, DELETE, ALTER, etc.)
                query.executeUpdate();
            }
        } catch (Exception e) {
            throw e; // Rethrow exception to be handled in calling method
        }
    }

    public void executeNativeSql(String sql, List<Object> parameters) throws Exception {
        if (sql == null || sql.trim().isEmpty()) {
            throw new IllegalArgumentException("SQL statement cannot be null or empty");
        }

        try {
            Query query = getEntityManager().createNativeQuery(sql);
            for (int i = 0; i < parameters.size(); i++) {
                query.setParameter(i + 1, parameters.get(i));
            }

            // Check if this is a SELECT query
            String trimmedSql = sql.trim().toUpperCase();
            if (trimmedSql.startsWith("SELECT") || trimmedSql.startsWith("SHOW") ||
                trimmedSql.startsWith("DESCRIBE") || trimmedSql.startsWith("EXPLAIN")) {
                // For SELECT queries, execute and get results but don't return them
                // This allows SELECT statements to run without throwing "executeUpdate with result sets" error
                query.getResultList();
            } else {
                // For DML statements (INSERT, UPDATE, DELETE, ALTER, etc.)
                query.executeUpdate();
            }
        } catch (Exception e) {
            throw e;
        }
    }

    public Object nativeScalarQuery(String sql, List<Object> parameters) {
        if (sql == null || sql.trim().isEmpty()) {
            throw new IllegalArgumentException("SQL statement cannot be null or empty");
        }
        Query query = getEntityManager().createNativeQuery(sql);
        if (parameters != null) {
            for (int i = 0; i < parameters.size(); i++) {
                query.setParameter(i + 1, parameters.get(i));
            }
        }
        query.setMaxResults(1);
        List<?> results = query.getResultList();
        return results.isEmpty() ? null : results.get(0);
    }

    public void flush() {
        getEntityManager().flush();
    }

    public void flushAndClear() {
        getEntityManager().flush();
        getEntityManager().clear();
    }

    // TODO(provider_api_not_carried: eclipselink:org.eclipse.persistence.descriptors.ClassDescriptor)
    public String getTableName() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTableName — see lower::lir's module docs");
    }

    public List<?> executeQuery(Class<?> entityType, String jpqlQuery) {
        return getEntityManager().createQuery(jpqlQuery, entityType).getResultList();
    }

    public List<Object[]> findObjectArrayByJpql(String jpql, Map<String, Object> parameters, TemporalType temporalType) {
        Query query = getEntityManager().createQuery(jpql);
        if (parameters != null) {
            Set<String> keys = parameters.keySet();
            for (String key : keys) {
                Object value = parameters.get(key);
                if (value instanceof Date && temporalType != null) {
                    query.setParameter(key, (Date) value, temporalType);
                } else {
                    query.setParameter(key, value);
                }
            }
        }
        return query.getResultList();
    }

    public <T> T executeQueryFirstResult(Class<T> entityType, String jpqlQuery) {
        try {
            return getEntityManager().createQuery(jpqlQuery, entityType)
                    .setMaxResults(1)
                    .getSingleResult();
        } catch (NoResultException e) {
            return null; // Handle the case where no entities are found
        } catch (NonUniqueResultException e) {
            // This exception won't be thrown since we're setting max results to 1
            return null;
        } catch (Exception e) {
            throw e; // Rethrow any other exceptions
        }
    }

    public T findFirstByJpql(String jpql) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        qry.setMaxResults(1);
        List<T> results = qry.getResultList();
        if (results.isEmpty()) {
            return null;
        }
        return results.get(0);
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters, Map<String, TemporalType> temporalTypes) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);

        for (Map.Entry<String, Object> param : parameters.entrySet()) {
            String paramName = param.getKey();
            Object paramValue = param.getValue();

            if (paramValue instanceof Date && temporalTypes.containsKey(paramName)) {
                TemporalType tt = temporalTypes.get(paramName);
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        return qry.getResultList();
    }

    public List<Object> findObjects(String jpql, Map<String, Object> parameters) {
        return findObjects(jpql, parameters, TemporalType.DATE);
    }

    public List<Object> findObjects(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object> qry = getEntityManager().createQuery(jpql, Object.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date pDate = (Date) pVal;
                qry.setParameter(pPara, pDate, TemporalType.DATE);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findObjects", jpql, e);
            return null;
        }
    }

    public List<Long> findLongList(String jpql, Map<String, Object> parameters) {
        return findLongList(jpql, parameters, TemporalType.DATE);
    }

    public List<Long> findLongList(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Long> qry = getEntityManager().createQuery(jpql, Long.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date pDate = (Date) pVal;
                qry.setParameter(pPara, pDate, TemporalType.DATE);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLongList", jpql, e);
            return null;
        }
    }

    // TODO(body: retention_namespace_token)
    public List<T> findRange(int[] range) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findRange — see lower::lir's module docs");
    }

    public T findFreshByJpql(String jpql, Map<String, Object> parameters) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        qry.setHint("javax.persistence.cache.storeMode", "REFRESH"); // Bypass cache
        qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            String param = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Date) {
                qry.setParameter(param, (Date) value, TemporalType.DATE);
            } else {
                qry.setParameter(param, value);
            }
        }
        qry.setMaxResults(1);
        try {
            return qry.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public T findFirstByJpql(String jpql, Map<String, Object> parameters) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        qry.setMaxResults(1);
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                qry.setParameter(pPara, pVal, TemporalType.DATE);
            } else {
                Object pVal = (Object) m.getValue();
                qry.setParameter(pPara, pVal);
            }
        }
        List<T> results = qry.getResultList();
        if (results.isEmpty()) {
            return null;
        }
        return results.get(0);
    }

    public T findFirstByJpql(String jpql, Map<String, Object> parameters, boolean withoutCache) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        qry.setMaxResults(1);
        if (withoutCache) {
            qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
            qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        }

        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                qry.setParameter(pPara, pVal, TemporalType.DATE);
            } else {
                Object pVal = (Object) m.getValue();
                qry.setParameter(pPara, pVal);
            }
        }
        List<T> results = qry.getResultList();
        if (results.isEmpty()) {
            return null;
        }
        return results.get(0);
    }

    protected abstract EntityManager getEntityManager();

    public void create(T entity) {
        getEntityManager().persist(entity);
    }

    public void createAndFlush(T entity) {
        getEntityManager().persist(entity);
        getEntityManager().flush(); // Immediately write to the database
        // NO clear() - entities remain managed
    }

    public void editAndFlush(T entity) {
        getEntityManager().merge(entity);
        getEntityManager().flush(); // Immediately write to the database
        // NO clear() - entities remain managed
    }

    public void refresh(T entity) {
        getEntityManager().refresh(entity);
    }

    public void edit(T entity) {
        getEntityManager().merge(entity);
    }

    public void batchEdit(List<T> entities) {
        batchEdit(entities, 25); // Default batch size set to 25
    }

    public void batchEdit(List<T> entities, int batchSize) {
        int i = 0;
        for (T entity : entities) {
            getEntityManager().merge(entity);
            i++;
            if (i % batchSize == 0) {
                getEntityManager().flush();
                getEntityManager().clear();
            }
        }
        // Flush one final time
        getEntityManager().flush();
        getEntityManager().clear();
    }

    public void batchCreate(List<T> entities) {
        batchCreate(entities, 25); // Default batch size set to 25
    }

    public void batchCreate(List<T> entities, int batchSize) {
        int i = 0;
        for (T entity : entities) {
            getEntityManager().persist(entity);
            i++;
            if (i % batchSize == 0) {
                getEntityManager().flush();
                getEntityManager().clear();
            }
        }
        // Flush one final time
        getEntityManager().flush();
        getEntityManager().clear();
    }

    public void editAndCommit(T entity) {
        Object id = getEntityManager().getEntityManagerFactory().getPersistenceUnitUtil().getIdentifier(entity);
        getEntityManager().merge(entity);
        getEntityManager().flush(); // Write to DB immediately
        getEntityManager().clear(); // Clear first-level (persistence context) cache
        if (id != null) {
            getEntityManager().getEntityManagerFactory().getCache().evict(entityClass, id); // Evict from second-level cache
        }
    }

    public void evictFromSharedCache(Object id) {
        if (id == null) {
            return;
        }
        getEntityManager().getEntityManagerFactory().getCache().evict(entityClass, id);
    }

    public void remove(T entity) {
        getEntityManager().remove(getEntityManager().merge(entity));
    }

    public T find(Object id) {
        if (id == null) {
            return null;
        }
        try {
            return getEntityManager().find(entityClass, id);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    public T getReference(Object id) {
        if (id == null) {
            return null;
        }
        try {
            return getEntityManager().getReference(entityClass, id);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    public T findWithoutCache(Object id) {
        Map<String, Object> props = new HashMap<>();
        props.put("javax.persistence.cache.retrieveMode", CacheRetrieveMode.BYPASS);
        props.put("javax.persistence.cache.storeMode", CacheStoreMode.REFRESH);
        return getEntityManager().find(entityClass, id, props);
    }

    public T findWithLock(Object id) {
        Map<String, Object> props = new HashMap<>();
        props.put("javax.persistence.cache.retrieveMode", CacheRetrieveMode.BYPASS);
        props.put("javax.persistence.cache.storeMode", CacheStoreMode.REFRESH);
        return getEntityManager().find(entityClass, id, LockModeType.PESSIMISTIC_WRITE, props);
    }

    // TODO(body: retention_namespace_token)
    public List<T> findAll(boolean withoutRetired) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAll — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public List<T> findAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAll — see lower::lir's module docs");
    }

    public List<T> findAll(String fieldName) {
        return findAll(fieldName, "", false);
    }

    public List<T> findAll(String fieldName, boolean withoutRetired) {
        return findAll(fieldName, "", withoutRetired);
    }

    public List<T> findAll(String fieldName, String fieldValue) {
        return findAll(fieldName, fieldValue, false);
    }

    public List<T> findByJpql(String jpql) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        return qry.getResultList();
    }

    public List<T> findByJpql(String jpql, boolean noCache) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        if (noCache) {
            qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
            qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        }
        return qry.getResultList();
    }

    public List<T> findByJpqlWithRange(String jpql, int startPosition, int maxResults) {
        return getEntityManager().createQuery(jpql, entityClass).setFirstResult(startPosition).setMaxResults(maxResults).getResultList();
    }

    public List<T> findByJpqlWithRange(String jpql, Map<String, Object> parameters, int startPosition, int maxResults) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                if (entry.getValue() instanceof Date) {
                    qry.setParameter(entry.getKey(), (Date) entry.getValue(), TemporalType.TIMESTAMP);
                } else {
                    qry.setParameter(entry.getKey(), entry.getValue());
                }
            }
        }
        qry.setFirstResult(Math.max(startPosition, 0));
        qry.setMaxResults(Math.max(maxResults, 1));
        try {
            return qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findByJpqlWithRange", jpql, e);
            return new ArrayList<>();
        }
    }

    public List<T> findByJpqlWithRangeStrict(String jpql, Map<String, Object> parameters, int startPosition, int maxResults) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                if (entry.getValue() instanceof Date) {
                    qry.setParameter(entry.getKey(), (Date) entry.getValue(), TemporalType.TIMESTAMP);
                } else {
                    qry.setParameter(entry.getKey(), entry.getValue());
                }
            }
        }
        qry.setFirstResult(Math.max(startPosition, 0));
        qry.setMaxResults(Math.max(maxResults, 1));
        return qry.getResultList();
    }

    public List<?> findLightsByJpql(String jpql) {
        Query qry = getEntityManager().createQuery(jpql);
        return qry.getResultList();
    }

    private List<Long> executeLongJpqlQuery(String jpql, Map<String, Object> parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);

        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<Long> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("executeLongJpqlQuery", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<Long> findLongValuesByJpql(String jpql, Map<String, Object> parameters) {
        return executeLongJpqlQuery(jpql, parameters, TemporalType.DATE);
    }

    public List<Long> findLongValuesByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        return executeLongJpqlQuery(jpql, parameters, tt);
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters) {
        return findDTOsByJpql(jpql, parameters);
    }

    public List<?> findDTOsByJpql(String jpql, Map<String, Object> parameters) {
        Query qry = getEntityManager().createQuery(jpql);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, TemporalType.DATE);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findDTOsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        return findDTOsByJpql(jpql, parameters, tt);
    }

    public List<?> findDTOsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findDTOsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, boolean noCache) {
        return findDTOsByJpql(jpql, parameters, tt, noCache);
    }

    public List<?> findDTOsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, boolean noCache) {
        Query qry = getEntityManager().createQuery(jpql);

        if (noCache) {
            qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
            qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        }

        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findDTOsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<Object[]> findRawResultsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<Object[]> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findRawResultsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpqlWithoutCache(String jpql, Map<String, Object> parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);

        qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
        qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");

        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLightsByJpqlWithoutCache", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, int maxRecords) {
        Query qry = getEntityManager().createQuery(jpql);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        qry.setMaxResults(maxRecords);
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLightsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, int maxRecords, boolean noCache) {
        Query qry = getEntityManager().createQuery(jpql);

        if (noCache) {
            qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
            qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        }

        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        List<?> resultList;
        qry.setMaxResults(maxRecords);
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLightsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<?> findLightsByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, int maxRecords, int firstResult) {
        Query qry = getEntityManager().createQuery(jpql);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        if (firstResult > 0) {
            qry.setFirstResult(firstResult);
        }
        qry.setMaxResults(maxRecords);

        List<?> resultList;
        try {
            resultList = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLightsByJpql", jpql, e);
            resultList = new ArrayList<>();
        }

        return resultList;
    }

    public List<T> findByJpql(String jpql, int maxResults) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        qry.setMaxResults(maxResults);
        return qry.getResultList();
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                qry.setParameter(pPara, pVal, TemporalType.DATE);
            } else {
                Object pVal = (Object) m.getValue();
                qry.setParameter(pPara, pVal);
            }
        }

        List<T> ts;
        try {
            ts = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findByJpql", jpql, e);
            ts = new ArrayList<>();
        }

        return ts;
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters, int fromRecord, int toRecord) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                qry.setParameter(pPara, pVal, TemporalType.DATE);
            } else {
                Object pVal = m.getValue();
                qry.setParameter(pPara, pVal);
            }
        }

        // Apply pagination if valid range is provided
        if (fromRecord >= 0) {
            qry.setFirstResult(fromRecord);
        }
        if (toRecord > 0) {
            qry.setMaxResults(toRecord - fromRecord + 1);
        }

        List<T> ts;
        try {
            ts = qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findByJpql", jpql, e);
            ts = new ArrayList<>();
        }

        return ts;
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }

        }
        return qry.getResultList();
    }

    public List<Object[]> findObjectsArrayByNativeQuery(String sql, Map<String, Object> parameters, List<Long> ids) {
        // Construct the IN clause dynamically
        String inClause = ids.stream()
                .map(id -> "?")
                .collect(Collectors.joining(", "));
        sql = sql.replace(":ids", inClause);

        Query query = getEntityManager().createNativeQuery(sql);
        int index = 1;
        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            query.setParameter(index++, entry.getValue());
        }
        for (Long id : ids) {
            query.setParameter(index++, id);
        }
        return query.getResultList();
    }

    public List<Object[]> findObjectsArrayByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        return qry.getResultList();
    }

    public List<Object[]> findObjectsArrayByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, int maxResults) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        qry.setMaxResults(maxResults);
        return qry.getResultList();
    }

    public List<Object> findObjectByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object> qry = getEntityManager().createQuery(jpql, Object.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        return qry.getResultList();
    }

    public List<ItemQuantityAndValues> findItemQuantityAndValuesList(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<ItemQuantityAndValues> qry = getEntityManager().createQuery(jpql, ItemQuantityAndValues.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        return qry.getResultList();
    }

    public Object findFirstObjectByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object> qry = getEntityManager().createQuery(jpql, Object.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public Object[] findObjectListByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public List<Date> findDateListByJpql(String jpql, Map<String, Object> parameters) {
        return findDateListByJpql(jpql, parameters, TemporalType.DATE);
    }

    public List<Date> findDateListByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Date> qry = getEntityManager().createQuery(jpql, Date.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        return qry.getResultList();
    }

    public List<Object> findObjectByJpql(String jpql) {
        TypedQuery<Object> qry = getEntityManager().createQuery(jpql, Object.class);
        return qry.getResultList();
    }

    public Object[] findAggregateModified(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        setParameterObjectList(qry, parameters, tt);

        try {
            Object[] obj = qry.getSingleResult();

            for (Object o : obj) {
                if (o == null) {
                    return null;
                }
            }

            return obj;
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregateModified", jpql, e);
            return null;
        }
    }

    public double findDoubleByJpql(String jpql, Map<String, Object> parameters) {
        return findDoubleByJpql(jpql, parameters, TemporalType.DATE, false);
    }

    public double findDoubleByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        return findDoubleByJpql(jpql, parameters, tt, false);
    }

    public double findDoubleByJpql(String jpql, Map<String, Object> parameters, boolean noCache) {
        return findDoubleByJpql(jpql, parameters, TemporalType.DATE, noCache);
    }

    public double findDoubleByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, boolean noCache) {
        TypedQuery<Double> qry = getEntityManager().createQuery(jpql, Double.class);

        for (Map.Entry<String, Object> e : parameters.entrySet()) {
            if (e.getValue() instanceof Date) {
                qry.setParameter(e.getKey(), (Date) e.getValue(), tt);
            } else {
                qry.setParameter(e.getKey(), e.getValue());
            }
        }

        // If noCache is requested, set hints to bypass cache
        if (noCache) {
            qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
            qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        }

        try {
            Double result = qry.getSingleResult();
            return result == null ? 0.0 : result;
        } catch (Exception e) {
            logSwallowedQueryFailure("findDoubleByJpql", jpql, e);
            return 0.0;
        }
    }

    public Date findDateByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Date> qry = (TypedQuery<Date>) getEntityManager().createQuery(jpql);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            Object d = qry.getSingleResult();
            return (Date) d;
        } catch (Exception e) {
            logSwallowedQueryFailure("findDateByJpql", jpql, e);
            return null;
        }
    }

    public long findLongByJpql(String jpql, Map<String, Object> parameters) {
        return findLongByJpql(jpql, parameters, TemporalType.DATE);
    }

    public long findLongByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Long> qry = (TypedQuery<Long>) getEntityManager().createQuery(jpql);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            Object d = qry.getSingleResult();
            return (Long) d;
        } catch (Exception e) {
            logSwallowedQueryFailure("findLongByJpql", jpql, e);
            return 0l;
        }
    }

    public Date findDateByJpql(String jpql, Map<String, Object> parameters) {
        return findDateByJpql(jpql, parameters, TemporalType.DATE);
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters, TemporalType tt, int maxRecords) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        qry.setMaxResults(maxRecords);
        return qry.getResultList();
    }

    public List<T> findByJpqlWithoutCache(String jpql, Map<String, Object> parameters, TemporalType tt, int maxRecords) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
        qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        if (maxRecords >= 0) {
            qry.setMaxResults(maxRecords);
        }

        return qry.getResultList();
    }

    public List<T> findByJpqlWithoutCache(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
        qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");

        return qry.getResultList();
    }

    public List<T> findByJpqlWithoutCache(String jpql, Map<String, Object> parameters) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, TemporalType.DATE);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
        qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
        return qry.getResultList();
    }

    public List<T> findByJpql(String jpql, Map<String, Object> parameters, int maxRecords) {
        return AbstractFacade.this.findByJpql(jpql, parameters, TemporalType.DATE, maxRecords);
    }

    public Long countByJpql(String jpql) {
        return countByJpql(jpql, null, TemporalType.DATE);
    }

    public Long countByJpql(String jpql, Map parameters) {
        return countByJpql(jpql, parameters, TemporalType.DATE);
    }

    public Long countByJpql(String jpql, Map parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);
        if (parameters != null) {
            Set s = parameters.entrySet();
            Iterator it = s.iterator();
            while (it.hasNext()) {
                Map.Entry m = (Map.Entry) it.next();
                Object pVal = m.getValue();
                String pPara = (String) m.getKey();
                if (pVal instanceof Date) {
                    Date d = (Date) pVal;
                    qry.setParameter(pPara, d, tt);
                } else {
                    qry.setParameter(pPara, pVal);
                }
            }
        }
        try {
            Object d = qry.getSingleResult();
            return (long) d;
        } catch (NoResultException e) {
            return null;
        }
    }

    public double sumByJpql(String jpql, Map parameters, TemporalType tt) {
        Query qry = getEntityManager().createQuery(jpql);
        if (parameters != null) {
            Set s = parameters.entrySet();
            Iterator it = s.iterator();
            while (it.hasNext()) {
                Map.Entry m = (Map.Entry) it.next();
                Object pVal = m.getValue();
                String pPara = (String) m.getKey();
                if (pVal instanceof Date) {
                    Date d = (Date) pVal;
                    qry.setParameter(pPara, d, tt);
                } else {
                    qry.setParameter(pPara, pVal);
                }
            }
        }
        try {
            Object d = qry.getSingleResult();
            return (double) d;
        } catch (NoResultException e) {
            return 0.0;
        }
    }

    public Double sumByJpql(String jpql) {
        Query qry = getEntityManager().createQuery(jpql);
        try {
            Object d = qry.getSingleResult();
            return (Double) d;
        } catch (NoResultException e) {
            return null;
        }
    }

    // TODO(body: retention_namespace_token)
    public List<T> findAll(String fieldName, String fieldValue, boolean withoutRetired) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAll — see lower::lir's module docs");
    }

    public T findFirstByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<T> qry = getEntityManager().createQuery(jpql, entityClass);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        qry.setMaxResults(1);
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        List<T> results = qry.getResultList();
        if (results.isEmpty()) {
            return null;
        }
        return results.get(0);
    }

    public <U> List<T> testMethod(U[] a, Collection<U> all) {
        List<T> myList = new ArrayList<T>();
        return myList;
    }

    public <U> List<T> findAll(String fieldName, int searchID, boolean withoutRetired) {
        jakarta.persistence.criteria.CriteriaBuilder cb = getEntityManager().getCriteriaBuilder();
        jakarta.persistence.criteria.CriteriaQuery<T> cq = cb.createQuery(entityClass);
        jakarta.persistence.criteria.Root<T> rt = cq.from(entityClass);
        if (withoutRetired) {
            cq.where(cb.and(cb.equal(rt.get("retired"), false)), cb.equal(rt.get(fieldName).get("id"), searchID));
        } else {
            cq.where(cb.equal(rt.get("retired"), false));
        }
        return getEntityManager().createQuery(cq).getResultList();
    }

    public int count() {
        jakarta.persistence.criteria.CriteriaQuery cq = getEntityManager().getCriteriaBuilder().createQuery();
        jakarta.persistence.criteria.Root<T> rt = cq.from(entityClass);
        cq.select(getEntityManager().getCriteriaBuilder().count(rt));
        jakarta.persistence.Query q = getEntityManager().createQuery(cq);
        return ((Long) (q.getSingleResult())).intValue();
    }

    public Double findAggregateDbl(String strJQL) {
        Query q = getEntityManager().createQuery(strJQL);
        Double temd;
        try {
            temd = (Double) q.getSingleResult();
            if (temd == null) {
                temd = 0.0;
            }
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregateDbl", strJQL, e);
            temd = 0.0;
        }
        return temd;
    }

    public Long findAggregateLong(String strJQL) {
        Query q = getEntityManager().createQuery(strJQL);
        Long temd;
        try {
            temd = (Long) q.getSingleResult();
            if (temd == null) {
                temd = 0L;
            }
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregateLong", strJQL, e);
            temd = 0L;
        }
        return temd;
    }

    public Long findLongByJpql(String strJQL) {
        Query q = getEntityManager().createQuery(strJQL);
        try {
            return (Long) q.getSingleResult();
        } catch (Exception e) {
            logSwallowedQueryFailure("findLongByJpql", strJQL, e);
            return 0l;
        }
    }

    @Deprecated
    public List<String> findString(String strJQL) {
        Query q = getEntityManager().createQuery(strJQL);
        try {
            return q.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findString", strJQL, e);
//            
            return null;
        }
    }

    @Deprecated
    public List<String> findString(String strJQL, Map map) {
        return findString(strJQL, map, TemporalType.DATE);
    }

    @Deprecated
    public List<String> findString(String strJQL, Map map, TemporalType tt, int noOfRows) {
        Query q = getEntityManager().createQuery(strJQL);
        Set s = map.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                q.setParameter(pPara, pVal, tt);
            } else {
                q.setParameter(pPara, m.getValue());
            }
        }
        if (noOfRows != 0) {
            q.setMaxResults(noOfRows);
        }
        try {
            return q.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findString", strJQL, e);
//            
            return null;
        }
    }

    @Deprecated
    public List<String> findString(String strJQL, Map map, TemporalType tt) {
        return findString(strJQL, map, tt, 0);
    }

    public List<String> findStringListByJpql(String jpql) {
        try {
            return getEntityManager().createQuery(jpql, String.class).getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findStringListByJpql", jpql, e);
            return new ArrayList<>();
        }
    }

    // TODO(body: retention_namespace_token)
    public List<String> findStringListByJpql(String jpql, Map<String, Object> parameters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findStringListByJpql — see lower::lir's module docs");
    }

    public List<Object[]> findAggregates(String jpql, Map<String, Object> parameters) {
        return findAggregates(jpql, parameters, TemporalType.DATE);
    }

    public List<Object[]> findAggregates(String jpql) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        try {
            return qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregates", jpql, e);
            return null;
        }
    }

    public Double findSingleResultByJpql(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Double> qry = getEntityManager().createQuery(jpql, Double.class);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, tt);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        try {
            return qry.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public List<Object[]> findAggregates(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date pDate = (Date) pVal;
                // qry.setParameter(pPara, pDate, TemporalType.DATE);
                qry.setParameter(pPara, pDate, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getResultList();
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregates", jpql, e);
            return null;
        }
    }

    private void setParameterObjectList(TypedQuery<Object[]> qry, Map<String, Object> parameters, TemporalType temporalType) {
        if (parameters == null) {
            return;
        }

        Set s = parameters.entrySet();
        Iterator it = s.iterator();

        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                qry.setParameter(pPara, pVal, temporalType);
            } else {
                Object pVal = (Object) m.getValue();
                qry.setParameter(pPara, pVal);
            }
        }
    }

    public Object[] findAggregat(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        setParameterObjectList(qry, parameters, tt);

        try {
            Object[] obj = qry.getSingleResult();

            for (Object o : obj) {
                if (o == null) {
                    return null;
                }
            }

            return obj;
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregat", jpql, e);
            return null;
        }
    }

    public Object[] findAggregate(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date pDate = (Date) pVal;
                // qry.setParameter(pPara, pDate, TemporalType.DATE);
                qry.setParameter(pPara, pDate, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getSingleResult();
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregate", jpql, e);
            return null;
        }
    }

    public Object[] findSingleAggregate(String jpql, Map<String, Object> parameters) {
        return findSingleAggregate(jpql, parameters, TemporalType.DATE);
    }

    public Double findSingleResultByJpql(String jpql, Map<String, Object> parameters) {
        TypedQuery<Double> qry = getEntityManager().createQuery(jpql, Double.class);
        Set<Map.Entry<String, Object>> entries = parameters.entrySet();

        for (Map.Entry<String, Object> entry : entries) {
            String paramName = entry.getKey();
            Object paramValue = entry.getValue();

            if (paramValue instanceof Date) {
                qry.setParameter(paramName, (Date) paramValue, TemporalType.DATE);
            } else {
                qry.setParameter(paramName, paramValue);
            }
        }

        try {
            return qry.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public Object[] findSingleAggregate(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Object[]> qry = getEntityManager().createQuery(jpql, Object[].class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date pDate = (Date) pVal;
                qry.setParameter(pPara, pDate, TemporalType.DATE);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }
        try {
            return qry.getSingleResult();
        } catch (Exception e) {
            logSwallowedQueryFailure("findSingleAggregate", jpql, e);
            return null;
        }
    }

    public Double findAggregateDbl(String jpql, Map<String, Date> parameters) {
        return findAggregateDbl(jpql, parameters, false);
    }

    public Double findAggregateDbl(String jpql, Map<String, Date> parameters, boolean withoutCache) {
        Query qry = getEntityManager().createQuery(jpql);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            String pPara = (String) m.getKey();
            if (m.getValue() instanceof Date) {
                Date pVal = (Date) m.getValue();
                Date pDate = (Date) pVal;

                // If noCache is requested, set hints to bypass cache
                if (withoutCache) {
                    qry.setHint("javax.persistence.cache.storeMode", "REFRESH");
                    qry.setHint("javax.persistence.cache.retrieveMode", "BYPASS");
                }

                qry.setParameter(pPara, pDate, TemporalType.DATE);
            } else {
                qry.setParameter(pPara, m.getValue());
            }
        }
        try {
            Double result = (Double) qry.getSingleResult();
            return result == null ? 0.0 : result;
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregateDbl", jpql, e);
            return 0.0;
        }
    }

    public Long findAggregateLong(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<Long> qry = getEntityManager().createQuery(jpql, Long.class);
        Set s = parameters.entrySet();
        Iterator it = s.iterator();
        while (it.hasNext()) {
            Map.Entry m = (Map.Entry) it.next();
            Object pVal = m.getValue();
            String pPara = (String) m.getKey();
            if (pVal instanceof Date) {
                Date d = (Date) pVal;
                qry.setParameter(pPara, d, tt);
            } else {
                qry.setParameter(pPara, pVal);
            }
        }

        try {
            return (Long) qry.getSingleResult();
        } catch (Exception e) {
            logSwallowedQueryFailure("findAggregateLong", jpql, e);
            return 0L;
        }
    }

    public Object findSingleScalar(String jpql, Map<String, Object> parameters) {
        Query query = getEntityManager().createQuery(jpql);

        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                query.setParameter(entry.getKey(), entry.getValue());
            }
        }

        try {
            return query.getSingleResult();
        } catch (NoResultException e) {
            return null;
        } catch (Exception e) {
            logSwallowedQueryFailure("findSingleScalar", jpql, e);
            return null;
        }
    }

    public int updateByJpql(String jpql, Map<String, Object> parameters) {
        Query query = getEntityManager().createQuery(jpql);

        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                String paramName = entry.getKey();
                Object paramValue = entry.getValue();
                
                if (paramValue instanceof Date) {
                    query.setParameter(paramName, (Date) paramValue, TemporalType.TIMESTAMP);
                } else {
                    query.setParameter(paramName, paramValue);
                }
            }
        }

        try {
            return query.executeUpdate();
        } catch (Exception e) {
            throw new RuntimeException("Failed to execute JPQL update: " + jpql, e);
        }
    }

    public int updateByJpql(String jpql, Map<String, Object> parameters, TemporalType temporalType) {
        Query query = getEntityManager().createQuery(jpql);

        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                String paramName = entry.getKey();
                Object paramValue = entry.getValue();
                
                if (paramValue instanceof Date && temporalType != null) {
                    query.setParameter(paramName, (Date) paramValue, temporalType);
                } else {
                    query.setParameter(paramName, paramValue);
                }
            }
        }

        try {
            return query.executeUpdate();
        } catch (Exception e) {
            throw new RuntimeException("Failed to execute JPQL update: " + jpql, e);
        }
    }

    public List<Object[]> findByNativeQuery(String sql, List<Object> params) {
        Query q = getEntityManager().createNativeQuery(sql);
        if (params != null) {
            for (int i = 0; i < params.size(); i++) {
                q.setParameter(i + 1, params.get(i));
            }
        }
        @SuppressWarnings("unchecked")
        List<Object[]> rows = q.getResultList();
        return rows != null ? rows : new ArrayList<>();
    }
}
