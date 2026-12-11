package com.divudi.domain.service.forms;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class FormApiException extends RuntimeException {

    public FormApiException(String message) {
        this(message, message != null && message.toLowerCase().contains("not found") ? 404 : 400);
    }

    public FormApiException(String message, int status) {
        super(message);
        this.status = status;
    }

    private static final long serialVersionUID = 1L;

    private final int status;

    public int getStatus() {
        return status;
    }
}
