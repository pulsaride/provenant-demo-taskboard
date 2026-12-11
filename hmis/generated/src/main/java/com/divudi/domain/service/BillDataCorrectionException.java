package com.divudi.domain.service;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class BillDataCorrectionException extends RuntimeException {

    public BillDataCorrectionException(String message) {
        this(message, 400);
    }

    public BillDataCorrectionException(String message, int status) {
        super(message);
        this.status = status;
    }

    private static final long serialVersionUID = 1L;

    private final int status;

    public int getStatus() {
        return status;
    }
}
