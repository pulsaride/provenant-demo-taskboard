package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class FinalBillPrintRowDTO implements Serializable {

    public FinalBillPrintRowDTO(String label, double amount, int order) {
        this.label = label;
        this.amount = amount;
        this.order = order;
    }

    private final String label;

    private final double amount;

    private final int order;

    public String getLabel() {
        return label;
    }

    public double getAmount() {
        return amount;
    }

    public int getOrder() {
        return order;
    }
}
