package com.divudi.domain.core.data;

public enum OpdBillingStrategy {
    SINGLE_BILL_FOR_ALL_ORDERS("Single Bill for All Orders"),
    ONE_BILL_PER_DEPARTMENT("One Bill for each Department that provides the Service or Investigation"),
    ONE_BILL_PER_DEPARTMENT_AND_CATEGORY("One Bill for each Department and service/investigation category"),
    ;

    private OpdBillingStrategy(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
