package com.divudi.domain.core.data;

public enum ItemBarcodeGenerationStrategy {
    BY_ITEM("By Item"),
    BY_BATCH("By Batch"),
    BY_INDIVIDUAL_UNIT("By Individual Unit"),
    ;

    private ItemBarcodeGenerationStrategy(String description) {
        this.description = description;
    }

    private final String description;

    public String getDescription() {
        return description;
    }
}
