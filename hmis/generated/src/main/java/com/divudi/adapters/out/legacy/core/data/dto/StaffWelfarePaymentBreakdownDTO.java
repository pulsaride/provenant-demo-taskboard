package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.Title;
import java.io.Serializable;

public class StaffWelfarePaymentBreakdownDTO implements Serializable {

    public StaffWelfarePaymentBreakdownDTO(String billDeptId, String staffEpfNo, Title staffTitle, String staffName, PaymentMethod paymentMethod, Double paidValue) {
        this.billDeptId = billDeptId;
        this.staffEpfNo = staffEpfNo;
        this.staffTitle = staffTitle;
        this.staffName = staffName;
        this.paymentMethod = paymentMethod;
        this.paidValue = paidValue != null ? paidValue : 0.0;
    }

    private String billDeptId;

    private String staffEpfNo;

    private Title staffTitle;

    private String staffName;

    private PaymentMethod paymentMethod;

    private Double paidValue;

    public String getStaffNameWithTitle() {
        if (staffTitle != null) {
            return staffTitle.name().replace("_", " ") + ". " + (staffName != null ? staffName : "");
        }
        return staffName != null ? staffName : "";
    }

    public String getPaymentMethodLabel() {
        return paymentMethod != null ? paymentMethod.getLabel() : "";
    }

    public String getBillDeptId() {
        return billDeptId;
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

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public Double getPaidValue() {
        return paidValue;
    }
}
