package com.divudi.domain.service;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class DrawerBusyException extends RuntimeException {

    public DrawerBusyException(String message) {
        super(message);
    }

    private static final long serialVersionUID = 1L;
}
