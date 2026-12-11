package com.divudi.domain.core.data;

public enum NotificationMedium {
    SYSTEM_NOTIFICATION("System Notification"),
    SMS("SMS"),
    EMAIL("Email"),
    ;

    private NotificationMedium(String description) {
        this.description = description;
    }

    private final String description;

    public String getDescription() {
        return description;
    }
}
