package com.divudi.domain.core.data;

public enum ItemListingStrategy {
    ALL_ITEMS("All Items"),
    SITE_FEE_ITEMS("Items with site fees"),
    ITEMS_OF_LOGGED_DEPARTMENT("Items of the Logged Department"),
    ITEMS_OF_LOGGED_INSTITUTION("Items of the Logged Institution"),
    ITEMS_OF_SELECTED_DEPARTMENT("Items of the Selected Department"),
    ITEMS_OF_SELECTED_INSTITUTIONS("Items of the Selected Institutions"),
    ITEMS_MAPPED_TO_LOGGED_DEPARTMENT("Items Mapped to the Logged Department"),
    ITEMS_MAPPED_TO_LOGGED_INSTITUTION("Items Mapped to the Logged Institution"),
    ITEMS_MAPPED_TO_SELECTED_DEPARTMENT("Items Mapped to the Selected Department"),
    ITEMS_MAPPED_TO_SELECTED_INSTITUTION("Items Mapped to the Selected Institution"),
    ;

    private ItemListingStrategy(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
