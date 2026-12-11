package com.divudi.domain.service.investigation;

// TODO(ejb: ejb_annotation_unmapped: ejb.ApplicationException)
// TODO(ejb_adapter: ejb_kind_unknown)
public class InvestigationAlreadyExistsException extends RuntimeException {

    public InvestigationAlreadyExistsException(Long existingId) {
        super("Investigation already exists with ID: " + existingId);
        this.existingId = existingId;
    }

    private static final long serialVersionUID = 1L;

    private final Long existingId;

    public Long getExistingId() {
        return existingId;
    }
}
