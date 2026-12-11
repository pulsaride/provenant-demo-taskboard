package com.divudi.domain.service.inward;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class InwardPaymentException extends RuntimeException {

    public InwardPaymentException(String message) {
        super(message);
    }

    public InwardPaymentException(String message, Throwable cause) {
        super(message, cause);
    }

    private static final long serialVersionUID = 1L;
}
