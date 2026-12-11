package com.divudi.domain.core.data;

public enum OpdTokenNumberGenerationStrategy {
    NO_TOKEN_GENERATION("No Token Generation"),
    BILLS_BY_DEPARTMENT("Bills by Department"),
    BILLS_BY_DEPARTMENT_AND_CATEGORY("Bills by Department and Category"),
    BILLS_BY_DEPARTMENT_CATEGORY_AND_FROMSTAFF("Bills by Department, Category, and fromStaff"),
    ;

    private OpdTokenNumberGenerationStrategy(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
