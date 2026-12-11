package com.divudi.domain.core.data;

public enum ScheduledProcess {
    Record_Pharmacy_Stock_Values("Record Pharmacy Stock Values"),
    All_Drawer_Balances("All Drawer Balances"),
    All_Collection_Centre_Balances("All Collection Centre Balances"),
    All_Credit_Company_Balances("All Credit Company Balances"),
    Archive_Old_StockHistory_Records("Archive Old StockHistory Records"),
    Archive_Old_ItemBatch_Records("Archive Old ItemBatch Records"),
    ;

    private ScheduledProcess(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
