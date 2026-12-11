package com.divudi.domain.core.data;

import com.divudi.domain.core.data.RequestCategory;

public enum RequestType {
    BILL_CANCELLATION("Bill Cancellation", RequestCategory.CANCELLATION, "CAN"),
    ITEM_REFUND("Item Refund", RequestCategory.REFUND, "I-REF"),
    FULL_REFUND("Full Refund", RequestCategory.REFUND, "F-REF"),
    PARTIAL_REFUND("Partial Refund", RequestCategory.REFUND, "P-REF"),
    SERVICE_REFUND("Service Refund", RequestCategory.REFUND, "S-REF"),
    EDIT_REQUEST("Edit Request", RequestCategory.EDIT, "EDT"),
    INFORMATION_UPDATE("Information Update", RequestCategory.EDIT, "UPT"),
    QUANTITY_CHANGE("Quantity Change", RequestCategory.EDIT, "QCH"),
    DATE_MODIFICATION("Date Modification", RequestCategory.EDIT, "DMOD"),
    DRAWER_ADJUSTMENT("Drawer Adjustment", RequestCategory.ADJUSTMENT, "DRADJ"),
    NON_CASH_SETTLEMENT_APPROVAL("Non-Cash Settlement Approval", RequestCategory.APROVEL, "NC-SET-APV"),
    PETTYCASH_APROVEL("Petty Cash Request", RequestCategory.APROVEL, "PTY-CH"),
    PETTYCASH_CANCELLATION("Cancel Petty Cash", RequestCategory.APROVEL, "CAN-PTY-CH"),
    PHARMACY_RETAIL_SALE_RETURN_APPROVAL("Pharmacy Retail Sale Return Approval", RequestCategory.APROVEL, "PH-RET-APV"),
    PHARMACY_STOCK_QTY_ADJUSTMENT_APPROVAL("Pharmacy Stock Quantity Adjustment Approval", RequestCategory.APROVEL, "PH-QTY-APV"),
    PHARMACY_PRICE_ADJUSTMENT_APPROVAL("Pharmacy Price Adjustment Approval", RequestCategory.APROVEL, "PH-PRC-APV"),
    PHARMACY_EXPIRY_DATE_ADJUSTMENT_APPROVAL("Pharmacy Expiry Date Adjustment Approval", RequestCategory.APROVEL, "PH-EXP-APV"),
    ;

    private RequestType(String displayName, RequestCategory category, String code) {
        this.displayName = displayName;
        this.category = category;
        this.code = code;
    }

    private final String displayName;

    private final RequestCategory category;

    private final String code;

    public String getDisplayName() {
        return displayName;
    }

    public RequestCategory getCategory() {
        return category;
    }

    public String getCode() {
        return code;
    }
}
