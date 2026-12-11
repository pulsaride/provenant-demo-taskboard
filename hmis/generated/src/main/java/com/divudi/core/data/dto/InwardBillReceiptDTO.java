package com.divudi.core.data.dto;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import java.io.Serializable;
import java.util.Date;

public class InwardBillReceiptDTO implements Serializable {

    public InwardBillReceiptDTO() {
    }

    public InwardBillReceiptDTO(Long billId, String deptId, Date billDate, PaymentMethod paymentMethod, Double amount, String comments, String referenceBillDeptId, String departmentPrintingName, String departmentAddress, String departmentTelephone1, String departmentTelephone2, String departmentFax, String departmentEmail, Title patientTitle, String patientName, Date patientDob, Sex patientSex, String admissionTypeName, String bhtNo, Title cashierTitle, String cashierName) {
        this.billId = billId;
        this.deptId = deptId;
        this.billDate = billDate;
        this.paymentMethod = paymentMethod;
        this.amount = amount;
        this.comments = comments;
        this.referenceBillDeptId = referenceBillDeptId;
        this.departmentPrintingName = departmentPrintingName;
        this.departmentAddress = departmentAddress;
        this.departmentTelephone1 = departmentTelephone1;
        this.departmentTelephone2 = departmentTelephone2;
        this.departmentFax = departmentFax;
        this.departmentEmail = departmentEmail;
        this.patientTitle = patientTitle;
        this.patientName = patientName;
        this.patientDob = patientDob;
        this.patientSex = patientSex;
        this.admissionTypeName = admissionTypeName;
        this.bhtNo = bhtNo;
        this.cashierTitle = cashierTitle;
        this.cashierName = cashierName;
    }

    public InwardBillReceiptDTO(Long billId, String deptId, Date billDate, PaymentMethod paymentMethod, Double amount, String comments, String referenceBillDeptId, String departmentPrintingName, String departmentAddress, String departmentTelephone1, String departmentTelephone2, String departmentFax, String departmentEmail, Title patientTitle, String patientName, Date patientDob, Sex patientSex, String admissionTypeName, String bhtNo, Title cashierTitle, String cashierName, BillTypeAtomic billTypeAtomic, Boolean cancelled, Boolean refunded) {
        this(billId, deptId, billDate, paymentMethod, amount, comments, referenceBillDeptId, departmentPrintingName, departmentAddress, departmentTelephone1, departmentTelephone2, departmentFax, departmentEmail, patientTitle, patientName, patientDob, patientSex, admissionTypeName, bhtNo, cashierTitle, cashierName);
        this.billTypeAtomic = billTypeAtomic;
        this.cancelled = cancelled;
        this.refunded = refunded;
    }

    private Long billId;

    private String deptId;

    private Date billDate;

    private PaymentMethod paymentMethod;

    private Double amount;

    private String comments;

    private String referenceBillDeptId;

    private String departmentPrintingName;

    private String departmentAddress;

    private String departmentTelephone1;

    private String departmentTelephone2;

    private String departmentFax;

    private String departmentEmail;

    private Title patientTitle;

    private String patientName;

    private Date patientDob;

    private Sex patientSex;

    private String admissionTypeName;

    private String bhtNo;

    private Title cashierTitle;

    private String cashierName;

    private BillTypeAtomic billTypeAtomic;

    private Boolean cancelled;

    private Boolean refunded;

    public Long getBillId() {
        return billId;
    }

    public String getDeptId() {
        return deptId;
    }

    public Date getBillDate() {
        return billDate;
    }

    public void setBillDate(Date billDate) {
        this.billDate = billDate;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public Double getAmount() {
        return amount;
    }

    public String getComments() {
        return comments;
    }

    public String getReferenceBillDeptId() {
        return referenceBillDeptId;
    }

    public void setReferenceBillDeptId(String referenceBillDeptId) {
        this.referenceBillDeptId = referenceBillDeptId;
    }

    public String getDepartmentPrintingName() {
        return departmentPrintingName;
    }

    public String getDepartmentAddress() {
        return departmentAddress;
    }

    public String getDepartmentTelephone1() {
        return departmentTelephone1;
    }

    public String getDepartmentTelephone2() {
        return departmentTelephone2;
    }

    public String getDepartmentFax() {
        return departmentFax;
    }

    public String getDepartmentEmail() {
        return departmentEmail;
    }

    public Title getPatientTitle() {
        return patientTitle;
    }

    public void setPatientTitle(Title patientTitle) {
        this.patientTitle = patientTitle;
    }

    public String getPatientName() {
        return patientName;
    }

    public Date getPatientDob() {
        return patientDob;
    }

    public void setPatientDob(Date patientDob) {
        this.patientDob = patientDob;
    }

    public Sex getPatientSex() {
        return patientSex;
    }

    public void setPatientSex(Sex patientSex) {
        this.patientSex = patientSex;
    }

    public String getAdmissionTypeName() {
        return admissionTypeName;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public Title getCashierTitle() {
        return cashierTitle;
    }

    public String getCashierName() {
        return cashierName;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public boolean isCancelled() {
        return Boolean.TRUE.equals(cancelled);
    }

    public boolean isRefunded() {
        return Boolean.TRUE.equals(refunded);
    }

    public String getPatientNameWithTitle() {
        String temT;
        if (patientTitle != null) {
            temT = patientTitle.getLabel();
        } else {
            temT = "";
        }
        return temT + " " + (patientName != null ? patientName : "");
    }

    public String getCashierNameWithTitle() {
        String temT;
        if (cashierTitle != null) {
            temT = cashierTitle.getLabel();
        } else {
            temT = "";
        }
        return temT + " " + (cashierName != null ? cashierName : "");
    }

    public String getPatientAgeAsString() {
        if (patientDob == null) {
            return "Not Recorded";
        }
        String age = new CommonFunctions().calculateAge(patientDob, billDate);
        if ((age == null) || age.trim().isEmpty()) {
            return "Not Recorded";
        }
        return age;
    }
}
