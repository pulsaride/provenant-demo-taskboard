package com.divudi.domain.core.data;

public enum CollectingCentrePaymentMethod {
    FULL_PAYMENT_WITH_COMMISSION,
    PAYMENT_WITHOUT_COMMISSION,
    ;

    public String getLabel() {
        return this.toString();
    }
}
