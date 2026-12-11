package com.divudi.domain.core.data;

import java.util.Arrays;
import java.util.List;

public enum BankAccountType {
    BANK_ACCOUNT("Bank Account"),
    SAFE("Safe"),
    DEPOSIT_BOX("Deposit Box"),
    CASH_REGISTER("Cash Register"),
    VAULT("Vault"),
    ;

    private BankAccountType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }

    public static List<BankAccountType> getAllValues() {
        return Arrays.asList(BankAccountType.values());
    }
}
