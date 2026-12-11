package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class PharmacyTransferIssueDTO implements Serializable {

    public PharmacyTransferIssueDTO() {
    }

    public PharmacyTransferIssueDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String toDepartmentName, String transporterName, Boolean cancelled, Boolean refunded, String comments, BigDecimal costValue, BigDecimal saleValue) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.toDepartmentName = toDepartmentName;
        this.transporterName = transporterName;
        this.cancelled = cancelled;
        this.refunded = refunded;
        this.comments = comments;
        this.costValue = costValue;
        this.saleValue = saleValue;
    }

    public PharmacyTransferIssueDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String toDepartmentName, String transporterName, Boolean cancelled, Boolean refunded, String comments, BigDecimal costValue, BigDecimal purchaseValue, BigDecimal transferValue, BigDecimal saleValue) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.toDepartmentName = toDepartmentName;
        this.transporterName = transporterName;
        this.cancelled = cancelled;
        this.refunded = refunded;
        this.comments = comments;
        this.costValue = costValue;
        this.purchaseValue = purchaseValue;
        this.transferValue = transferValue;
        this.saleValue = saleValue;
    }

    public PharmacyTransferIssueDTO(Long billId, Object deptId, Date createdAt, Object fromDepartmentName, Object toDepartmentName, Object transporterName, Object cancelled, Object refunded, Object comments, Object costValue, Object purchaseValue, Object transferValue, Object saleValue) {
        this.billId = billId;
        this.deptId = deptId != null ? deptId.toString() : "";
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName != null ? fromDepartmentName.toString() : "";
        this.toDepartmentName = toDepartmentName != null ? toDepartmentName.toString() : "";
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

    private Long billId;

    private String deptId;

    private Date createdAt;

    private String fromDepartmentName;

    private String toDepartmentName;

    private String transporterName;

    private Boolean cancelled;

    private Boolean refunded;

    private String cancelledBillDeptId;

    private String comments;

    private BigDecimal costValue;

    private BigDecimal purchaseValue;

    private BigDecimal transferValue;

    private BigDecimal saleValue;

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

    public String getFromDepartmentName() {
        return fromDepartmentName;
    }

    public void setFromDepartmentName(String fromDepartmentName) {
        this.fromDepartmentName = fromDepartmentName;
    }

    public String getToDepartmentName() {
        return toDepartmentName;
    }

    public void setToDepartmentName(String toDepartmentName) {
        this.toDepartmentName = toDepartmentName;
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

    public Double getNetTotal() {
        return transferValue != null ? transferValue.doubleValue() : 0.0;
    }

    public Double getCostValueDouble() {
        return costValue != null ? costValue.doubleValue() : 0.0;
    }

    public Double getPurchaseValue() {
        return purchaseValue != null ? purchaseValue.doubleValue() : 0.0;
    }

    public Double getTransferValueDouble() {
        return transferValue != null ? transferValue.doubleValue() : 0.0;
    }

    public Double getSaleValue() {
        return saleValue != null ? saleValue.doubleValue() : 0.0;
    }

    public FromDepartment getFromDepartment() {
        return new FromDepartment(fromDepartmentName);
    }

    public ToDepartment getToDepartment() {
        return new ToDepartment(toDepartmentName);
    }

    public ToStaff getToStaff() {
        return new ToStaff(transporterName);
    }

    public CancelledBill getCancelledBill() {
        return new CancelledBill(cancelledBillDeptId);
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

    public static class ToDepartment {

        public ToDepartment(String name) {
            this.name = name;
        }
        private String name;

        public String getName() {
            return name;
        }
    }

    public static class ToStaff {

        public ToStaff(String personName) {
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
