package com.divudi.domain.service.pharmacy;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class PharmaceuticalItemApiException extends RuntimeException {

    public PharmaceuticalItemApiException(String message) {
        this(message, message != null && message.toLowerCase().contains("not found") ? 404 : 400);
    }

    public PharmaceuticalItemApiException(String message, int status) {
        super(message);
        this.status = status;
    }

    private static final long serialVersionUID = 1L;

    private final int status;

    public int getStatus() {
        return status;
    }
}
