package com.divudi.domain.data;

public class EntityDeleteNotAllowedException extends RuntimeException {

    public EntityDeleteNotAllowedException(String entityName, Object entityId, String message) {
        super(message);
        this.entityName = entityName;
        this.entityId = entityId;
    }

    public EntityDeleteNotAllowedException(String entityName, Object entityId, String message, Throwable cause) {
        super(message, cause);
        this.entityName = entityName;
        this.entityId = entityId;
    }

    private final String entityName;

    private final Object entityId;

    public String getEntityName() {
        return entityName;
    }

    public Object getEntityId() {
        return entityId;
    }
}
