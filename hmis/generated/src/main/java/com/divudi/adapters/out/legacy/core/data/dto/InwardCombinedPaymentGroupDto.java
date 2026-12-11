package com.divudi.adapters.out.legacy.core.data.dto;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import com.divudi.core.data.dto.InwardCombinedPaymentRowDto;

public class InwardCombinedPaymentGroupDto implements Serializable {

    public InwardCombinedPaymentGroupDto() {
    }

    public InwardCombinedPaymentGroupDto(String groupLabel) {
        this.groupLabel = groupLabel;
    }

    private static final long serialVersionUID = 1L;

    private String groupLabel;

    private List<InwardCombinedPaymentRowDto> rows = new ArrayList<>();

    private double total;

    private double cashIn;

    private double cashOut;

    private double cancelled;

    public void add(InwardCombinedPaymentRowDto row) {
        rows.add(row);
        double signed = row.getSignedAmount();
        total += signed;
        if (row.isCancellation()) {
            cancelled += signed;
        } else {
            if (row.isRefund()) {
                cashOut += signed;
            } else {
                cashIn += signed;
            }
        }
    }

    public int getCount() {
        return rows.size();
    }

    public String getGroupLabel() {
        return groupLabel;
    }

    public void setGroupLabel(String groupLabel) {
        this.groupLabel = groupLabel;
    }

    public List<InwardCombinedPaymentRowDto> getRows() {
        return rows;
    }

    public void setRows(List<InwardCombinedPaymentRowDto> rows) {
        this.rows = rows;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getCashIn() {
        return cashIn;
    }

    public void setCashIn(double cashIn) {
        this.cashIn = cashIn;
    }

    public double getCashOut() {
        return cashOut;
    }

    public void setCashOut(double cashOut) {
        this.cashOut = cashOut;
    }

    public double getCancelled() {
        return cancelled;
    }

    public void setCancelled(double cancelled) {
        this.cancelled = cancelled;
    }
}
