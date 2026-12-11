package com.divudi.domain.core.data;

public enum DiscountType {
    INDIVIDUAL_MEMBERSHIP("Individual Membership"),
    INDIVIDUAL_LOYALTY_CARD("Individual Loyalty Card"),
    FAMILY_MEMBERSHIP("Family Membership"),
    FAMILY_LOYALTY_CARD("Family Loyalty Card"),
    DISCOUNT_SCHEME("Discount Scheme"),
    STAFF_DISCOUNT("Staff Discount"),
    ;

    private DiscountType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
