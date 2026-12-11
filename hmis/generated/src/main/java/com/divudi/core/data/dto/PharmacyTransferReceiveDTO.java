package com.divudi.core.data.dto;

import com.divudi.domain.core.data.BillCategory;
import com.divudi.core.data.BillTypeAtomic;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class PharmacyTransferReceiveDTO implements Serializable {

    public PharmacyTransferReceiveDTO() {
    }

    public PharmacyTransferReceiveDTO(Long billId, String deptId, Date createdAt, String departmentName, String fromDepartmentName, String transporterName, Boolean cancelled, Boolean refunded, String comments, BigDecimal costValue, BigDecimal purchaseValue, BigDecimal saleValue) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.departmentName = departmentName;
        this.fromDepartmentName = fromDepartmentName;
        this.transporterName = transporterName;
        this.cancelled = cancelled;
        this.refunded = refunded;
        this.comments = comments;
        this.costValue = costValue;
        this.purchaseValue = purchaseValue;
        this.saleValue = saleValue;
    }

    public PharmacyTransferReceiveDTO(Long billId, String deptId, Date createdAt, String departmentName, String fromDepartmentName, String transporterName, Boolean cancelled, Boolean refunded, String comments, BigDecimal costValue, BigDecimal purchaseValue, BigDecimal transferValue, BigDecimal saleValue) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.departmentName = departmentName;
        this.fromDepartmentName = fromDepartmentName;
        this.transporterName = transporterName;
        this.cancelled = cancelled;
        this.refunded = refunded;
        this.comments = comments;
        this.costValue = costValue;
        this.purchaseValue = purchaseValue;
        this.transferValue = transferValue;
        this.saleValue = saleValue;
    }

    public PharmacyTransferReceiveDTO(Long billId, Object deptId, Date createdAt, Object departmentName, Object fromDepartmentName, Object transporterName, Object cancelled, Object refunded, Object comments, Object costValue, Object purchaseValue, Object transferValue, Object saleValue) {
        this.billId = billId;
        this.deptId = deptId != null ? deptId.toString() : "";
        this.createdAt = createdAt;
        this.departmentName = departmentName != null ? departmentName.toString() : "";
        this.fromDepartmentName = fromDepartmentName != null ? fromDepartmentName.toString() : "";
        this.transporterName = transporterName != null ? transporterName.toString() : "";
        // Handle both Boolean and numeric (0/1) boolean values from database
        if (cancelled instanceof Boolean) {
            this.cancelled = (Boolean) cancelled;
        } else if (cancelled instanceof Number) {
            this.cancelled = ((Number) cancelled).intValue() != 0;
        } else {
            this.cancelled = false;
        }

        if (refunded instanceof Boolean) {
            this.refunded = (Boolean) refunded;
        } else if (refunded instanceof Number) {
            this.refunded = ((Number) refunded).intValue() != 0;
        } else {
            this.refunded = false;
        }
        this.comments = comments != null ? comments.toString() : "";

        // Handle BigDecimal conversion for financial values
        if (costValue instanceof BigDecimal) {
            this.costValue = (BigDecimal) costValue;
        } else if (costValue instanceof Double) {
            this.costValue = BigDecimal.valueOf((Double) costValue);
        } else {
            this.costValue = BigDecimal.ZERO;
        }

        if (purchaseValue instanceof BigDecimal) {
            this.purchaseValue = (BigDecimal) purchaseValue;
        } else if (purchaseValue instanceof Double) {
            this.purchaseValue = BigDecimal.valueOf((Double) purchaseValue);
        } else {
            this.purchaseValue = BigDecimal.ZERO;
        }

        if (transferValue instanceof BigDecimal) {
            this.transferValue = (BigDecimal) transferValue;
        } else if (transferValue instanceof Double) {
            this.transferValue = BigDecimal.valueOf((Double) transferValue);
        } else {
            this.transferValue = BigDecimal.ZERO;
        }

        if (saleValue instanceof BigDecimal) {
            this.saleValue = (BigDecimal) saleValue;
        } else if (saleValue instanceof Double) {
            this.saleValue = BigDecimal.valueOf((Double) saleValue);
        } else {
            this.saleValue = BigDecimal.ZERO;
        }
    }

    public PharmacyTransferReceiveDTO(Object billClass, Long billId, Object deptId, Date createdAt, Object departmentName, Object fromDepartmentName, Object transporterName, Object cancelled, Object refunded, Object comments, Object costValue, Object purchaseValue, Object transferValue, Object saleValue, Object billedBillDeptId, Object billedBillId) {
        // Extract simple class name from TYPE(b)
        this.billClassSimpleName = extractSimpleClassName(billClass);

        this.billId = billId;
        this.deptId = deptId != null ? deptId.toString() : "";
        this.createdAt = createdAt;
        this.departmentName = departmentName != null ? departmentName.toString() : "";
        this.fromDepartmentName = fromDepartmentName != null ? fromDepartmentName.toString() : "";
        this.transporterName = transporterName != null ? transporterName.toString() : "";

        // Handle both Boolean and numeric (0/1) boolean values from database
        if (cancelled instanceof Boolean) {
            this.cancelled = (Boolean) cancelled;
        } else if (cancelled instanceof Number) {
            this.cancelled = ((Number) cancelled).intValue() != 0;
        } else {
            this.cancelled = false;
        }

        if (refunded instanceof Boolean) {
            this.refunded = (Boolean) refunded;
        } else if (refunded instanceof Number) {
            this.refunded = ((Number) refunded).intValue() != 0;
        } else {
            this.refunded = false;
        }
        this.comments = comments != null ? comments.toString() : "";

        // Handle BigDecimal conversion for financial values
        if (costValue instanceof BigDecimal) {
            this.costValue = (BigDecimal) costValue;
        } else if (costValue instanceof Double) {
            this.costValue = BigDecimal.valueOf((Double) costValue);
        } else {
            this.costValue = BigDecimal.ZERO;
        }

        if (purchaseValue instanceof BigDecimal) {
            this.purchaseValue = (BigDecimal) purchaseValue;
        } else if (purchaseValue instanceof Double) {
            this.purchaseValue = BigDecimal.valueOf((Double) purchaseValue);
        } else {
            this.purchaseValue = BigDecimal.ZERO;
        }

        if (transferValue instanceof BigDecimal) {
            this.transferValue = (BigDecimal) transferValue;
        } else if (transferValue instanceof Double) {
            this.transferValue = BigDecimal.valueOf((Double) transferValue);
        } else {
            this.transferValue = BigDecimal.ZERO;
        }

        if (saleValue instanceof BigDecimal) {
            this.saleValue = (BigDecimal) saleValue;
        } else if (saleValue instanceof Double) {
            this.saleValue = BigDecimal.valueOf((Double) saleValue);
        } else {
            this.saleValue = BigDecimal.ZERO;
        }

        // Handle billedBill fields (for cancelled receives linking to original issue)
        this.billedBillDeptId = billedBillDeptId != null ? billedBillDeptId.toString() : null;
        this.billedBillId = billedBillId instanceof Number ? ((Number) billedBillId).longValue() : null;
    }

    public PharmacyTransferReceiveDTO(BillTypeAtomic billTypeAtomic, Object billClass, Long billId, Object deptId, Date createdAt, Object departmentName, Object fromDepartmentName, Object transporterName, Object cancelled, Object refunded, Object comments, Object costValue, Object purchaseValue, Object transferValue, Object saleValue, Object billedBillDeptId, Object billedBillId) {
        this(billClass, billId, deptId, createdAt, departmentName, fromDepartmentName, transporterName, cancelled, refunded, comments, costValue, purchaseValue, transferValue, saleValue, billedBillDeptId, billedBillId);
        this.billTypeAtomic = billTypeAtomic;
    }

    private Long billId;

    private String deptId;

    private Date createdAt;

    private String departmentName;

    private String fromDepartmentName;

    private String transporterName;

    private Boolean cancelled;

    private Boolean refunded;

    private String cancelledBillDeptId;

    private String comments;

    private BigDecimal costValue;

    private BigDecimal purchaseValue;

    private BigDecimal transferValue;

    private BigDecimal saleValue;

    private String billClassSimpleName;

    private String billedBillDeptId;

    private Long billedBillId;

    private BillTypeAtomic billTypeAtomic;

    private String extractSimpleClassName(Object billClass) {
        if (billClass == null) {
            return "Bill";
        }

        String fullClassName;
        if (billClass instanceof Class) {
            fullClassName = ((Class<?>) billClass).getSimpleName();
        } else {
            fullClassName = billClass.toString();
            // Extract simple name if it's a full class path
            if (fullClassName.contains(".")) {
                fullClassName = fullClassName.substring(fullClassName.lastIndexOf('.') + 1);
            }
        }

        return fullClassName;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getDeptId() {
        return deptId;
    }

    public void setDeptId(String deptId) {
        this.deptId = deptId;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getFromDepartmentName() {
        return fromDepartmentName;
    }

    public void setFromDepartmentName(String fromDepartmentName) {
        this.fromDepartmentName = fromDepartmentName;
    }

    public String getTransporterName() {
        return transporterName;
    }

    public void setTransporterName(String transporterName) {
        this.transporterName = transporterName;
    }

    public Boolean getCancelled() {
        return cancelled;
    }

    public void setCancelled(Boolean cancelled) {
        this.cancelled = cancelled;
    }

    public Boolean getRefunded() {
        return refunded;
    }

    public void setRefunded(Boolean refunded) {
        this.refunded = refunded;
    }

    public String getCancelledBillDeptId() {
        return cancelledBillDeptId;
    }

    public void setCancelledBillDeptId(String cancelledBillDeptId) {
        this.cancelledBillDeptId = cancelledBillDeptId;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public BigDecimal getCostValue() {
        return costValue;
    }

    public void setCostValue(BigDecimal costValue) {
        this.costValue = costValue;
    }

    public BigDecimal getPurchaseValueBigDecimal() {
        return purchaseValue;
    }

    public void setPurchaseValue(BigDecimal purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public BigDecimal getTransferValue() {
        return transferValue;
    }

    public void setTransferValue(BigDecimal transferValue) {
        this.transferValue = transferValue;
    }

    public BigDecimal getSaleValueBigDecimal() {
        return saleValue;
    }

    public void setSaleValue(BigDecimal saleValue) {
        this.saleValue = saleValue;
    }

    public String getBillClassSimpleName() {
        return billClassSimpleName;
    }

    public void setBillClassSimpleName(String billClassSimpleName) {
        this.billClassSimpleName = billClassSimpleName;
    }

    public String getBilledBillDeptId() {
        return billedBillDeptId;
    }

    public void setBilledBillDeptId(String billedBillDeptId) {
        this.billedBillDeptId = billedBillDeptId;
    }

    public Long getBilledBillId() {
        return billedBillId;
    }

    public void setBilledBillId(Long billedBillId) {
        this.billedBillId = billedBillId;
    }

    public boolean isCancelledReceive() {
        return "CancelledBill".equals(billClassSimpleName);
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public boolean isNegativeInReport() {
        if (billTypeAtomic != null) {
            BillCategory category = billTypeAtomic.getBillCategory();
            return (category == BillCategory.CANCELLATION) || (category == BillCategory.REFUND);
        }
        return isCancelledReceive();
    }

    private Double signed(BigDecimal value) {
        if (value == null) {
            return 0.0;
        }
        double magnitude = Math.abs(value.doubleValue());
        return isNegativeInReport() ? -magnitude : magnitude;
    }

    public Double getSignedPurchaseValue() {
        return signed(purchaseValue);
    }

    public Double getSignedSaleValue() {
        return signed(saleValue);
    }

    public Double getSignedCostValue() {
        return signed(costValue);
    }

    public Double getSignedTransferValue() {
        return signed(transferValue);
    }

    public Double getNetTotal() {
        return transferValue != null ? transferValue.doubleValue() : 0.0;
    }

    public Double getCostValueDouble() {
        return costValue != null ? costValue.doubleValue() : 0.0;
    }

    public Double getPurchaseValue() {
        return purchaseValue != null ? purchaseValue.doubleValue() : 0.0;
    }

    public Double getPurchaseValueDouble() {
        return purchaseValue != null ? purchaseValue.doubleValue() : 0.0;
    }

    public Double getTransferValueDouble() {
        return transferValue != null ? transferValue.doubleValue() : 0.0;
    }

    public Double getSaleValue() {
        return saleValue != null ? saleValue.doubleValue() : 0.0;
    }

    public Department getDepartment() {
        return new Department(departmentName);
    }

    public FromDepartment getFromDepartment() {
        return new FromDepartment(fromDepartmentName);
    }

    public FromStaff getFromStaff() {
        return new FromStaff(transporterName);
    }

    public CancelledBill getCancelledBill() {
        return new CancelledBill(cancelledBillDeptId);
    }

    public static class Department {

        public Department(String name) {
            this.name = name;
        }
        private String name;

        public String getName() {
            return name;
        }
    }

    public static class FromDepartment {

        public FromDepartment(String name) {
            this.name = name;
        }
        private String name;

        public String getName() {
            return name;
        }
    }

    public static class FromStaff {

        public FromStaff(String personName) {
            this.personName = personName;
        }
        private String personName;

        public Person getPerson() {
            return new Person(personName);
        }

        public static class Person {

            public Person(String name) {
                this.name = name;
            }
            private String name;

            public String getName() {
                return name;
            }

            public String getNameWithTitle() {
                return name;
            }
        }
    }

    public static class CancelledBill {

        public CancelledBill(String deptId) {
            this.deptId = deptId;
        }
        private String deptId;

        public String getDeptId() {
            return deptId;
        }
    }
}
