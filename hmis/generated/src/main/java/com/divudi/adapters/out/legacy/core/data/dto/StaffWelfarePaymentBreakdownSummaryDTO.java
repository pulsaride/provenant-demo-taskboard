package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.data.Title;
import java.io.Serializable;

public class StaffWelfarePaymentBreakdownSummaryDTO implements Serializable {

    public StaffWelfarePaymentBreakdownSummaryDTO(String staffEpfNo, Title staffTitle, String staffName, Double totalPaidValue) {
        this.staffEpfNo = staffEpfNo;
        this.staffTitle = staffTitle;
        this.staffName = staffName;
        this.totalPaidValue = totalPaidValue != null ? totalPaidValue : 0.0;
    }

    private String staffEpfNo;

    private Title staffTitle;

    private String staffName;

    private Double totalPaidValue;

    public String getStaffNameWithTitle() {
        if (staffTitle != null) {
            return staffTitle.name().replace("_", " ") + ". " + (staffName != null ? staffName : "");
        }
        return staffName != null ? staffName : "";
    }

    public String getStaffEpfNo() {
        return staffEpfNo;
    }

    public Title getStaffTitle() {
        return staffTitle;
    }

    public String getStaffName() {
        return staffName;
    }

    public Double getTotalPaidValue() {
        return totalPaidValue;
    }
}
