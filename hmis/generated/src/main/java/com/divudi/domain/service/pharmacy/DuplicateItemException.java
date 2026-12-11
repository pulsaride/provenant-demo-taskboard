package com.divudi.domain.service.pharmacy;

public class DuplicateItemException extends Exception {

    public DuplicateItemException(Long existingId, Object existingDto) {
        super("Duplicate item, ID: " + existingId);
        this.existingId = existingId;
        this.existingDto = existingDto;
    }

    private final Long existingId;

    private final Object existingDto;

    public Long getExistingId() {
        return existingId;
    }

    public Object getExistingDto() {
        return existingDto;
    }
}
