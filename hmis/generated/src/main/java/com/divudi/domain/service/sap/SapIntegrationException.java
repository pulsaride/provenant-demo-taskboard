package com.divudi.domain.service.sap;

public class SapIntegrationException extends Exception {

    public SapIntegrationException(String message) {
        super(message);
    }

    public SapIntegrationException(String message, Throwable cause) {
        super(message, cause);
    }
}
