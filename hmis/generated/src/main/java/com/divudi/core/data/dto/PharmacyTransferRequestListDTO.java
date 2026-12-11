package com.divudi.core.data.dto;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class PharmacyTransferRequestListDTO implements Serializable {

    public PharmacyTransferRequestListDTO() {
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Boolean cancelled, Date cancelledAt, String cancellerName) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = cancelled;
        this.cancelledAt = cancelledAt;
        this.cancellerName = cancellerName;
        this.completed = false;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Date cancelledAt, String cancellerName) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = false;
        this.cancelledAt = cancelledAt;
        this.cancellerName = cancellerName;
        this.completed = false;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = false;
        this.cancelledAt = null;
        this.cancellerName = null;
        this.completed = false;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Boolean completed) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = false;
        this.cancelledAt = null;
        this.cancellerName = null;
        this.completed = completed;
        this.fullyIssued = false;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Boolean completed, Boolean fullyIssued) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = false;
        this.cancelledAt = null;
        this.cancellerName = null;
        this.completed = completed;
        this.fullyIssued = fullyIssued;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Boolean completed, Boolean fullyIssued, Boolean cancelled, Date cancelledAt, String cancellerName) {
        this(billId, deptId, createdAt, fromDepartmentName, creatorName, completed, fullyIssued);
        this.cancelled = (cancelled != null) && cancelled;
        this.cancelledAt = cancelledAt;
        this.cancellerName = cancellerName;
    }

    public PharmacyTransferRequestListDTO(Long billId, Object deptId, Date createdAt, Object fromDepartmentName, Object creatorName) {
        this.billId = billId;
        this.deptId = deptId != null ? deptId.toString() : "";
        this.createdAt = createdAt;
        this.fromDepartmentName = fromDepartmentName != null ? fromDepartmentName.toString() : "";
        this.creatorName = creatorName != null ? creatorName.toString() : "";
        this.cancelled = false;  // Default to not cancelled
        this.cancelledAt = null;
        this.cancellerName = "";
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String fromDepartmentName, String creatorName, Boolean cancelled, Date cancelledAt, String cancellerName, Boolean checked, Boolean approved) {
        this(billId, deptId, createdAt, fromDepartmentName, creatorName, cancelled, cancelledAt, cancellerName);
        this.checked = checked;
        this.approved = approved;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String toDepartmentName, String creatorName, Boolean cancelled, Date cancelledAt, String cancellerName, Double netTotal) {
        this.billId = billId;
        this.deptId = deptId;
        this.createdAt = createdAt;
        this.toDepartmentName = toDepartmentName;
        this.creatorName = creatorName;
        this.cancelled = cancelled;
        this.cancelledAt = cancelledAt;
        this.cancellerName = cancellerName;
        this.completed = false;
        this.netTotal = netTotal;
    }

    public PharmacyTransferRequestListDTO(Long billId, String deptId, Date createdAt, String toDepartmentName, String creatorName, Boolean cancelled, Date cancelledAt, String cancellerName, Double netTotal, String cancellationReason) {
        this(billId, deptId, createdAt, toDepartmentName, creatorName, cancelled, cancelledAt, cancellerName, netTotal);
        this.cancellationReason = cancellationReason;
    }

    private Long billId;

    private String deptId;

    private Date createdAt;

    private String fromDepartmentName;

    private String creatorName;

    private Boolean cancelled;

    private Date cancelledAt;

    private String cancellerName;

    private Boolean completed;

    private Boolean fullyIssued;

    private String toDepartmentName;

    private Boolean checked;

    private Boolean approved;

    private Double netTotal;

    private String cancellationReason;

    private List<PharmacyTransferRequestIssueDTO> issuedBills = new ArrayList<>();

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

    public String getCreatorName() {
        return creatorName;
    }

    public void setCreatorName(String creatorName) {
        this.creatorName = creatorName;
    }

    public Boolean getCancelled() {
        return cancelled;
    }

    public void setCancelled(Boolean cancelled) {
        this.cancelled = cancelled;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }

    public Boolean getFullyIssued() {
        return fullyIssued;
    }

    public void setFullyIssued(Boolean fullyIssued) {
        this.fullyIssued = fullyIssued;
    }

    public String getToDepartmentName() {
        return toDepartmentName;
    }

    public void setToDepartmentName(String toDepartmentName) {
        this.toDepartmentName = toDepartmentName;
    }

    public Boolean getChecked() {
        return checked;
    }

    public void setChecked(Boolean checked) {
        this.checked = checked;
    }

    public Boolean getApproved() {
        return approved;
    }

    public void setApproved(Boolean approved) {
        this.approved = approved;
    }

    public Double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(Double netTotal) {
        this.netTotal = netTotal;
    }

    public Date getCancelledAt() {
        return cancelledAt;
    }

    public void setCancelledAt(Date cancelledAt) {
        this.cancelledAt = cancelledAt;
    }

    public String getCancellerName() {
        return cancellerName;
    }

    public void setCancellerName(String cancellerName) {
        this.cancellerName = cancellerName;
    }

    public String getCancellationReason() {
        return cancellationReason;
    }

    public void setCancellationReason(String cancellationReason) {
        this.cancellationReason = cancellationReason;
    }

    public List<PharmacyTransferRequestIssueDTO> getIssuedBills() {
        return issuedBills;
    }

    public void setIssuedBills(List<PharmacyTransferRequestIssueDTO> issuedBills) {
        this.issuedBills = issuedBills;
    }

    public Department getDepartment() {
        return new Department(fromDepartmentName);
    }

    public Creater getCreater() {
        return new Creater(creatorName);
    }

    public CancelledBill getCancelledBill() {
        return new CancelledBill(cancelledAt, cancellerName);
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

    public static class Creater {

        public Creater(String name) {
            this.webUserPerson = new WebUserPerson(name);
        }
        private WebUserPerson webUserPerson;

        public WebUserPerson getWebUserPerson() {
            return webUserPerson;
        }
    }

    public static class WebUserPerson {

        public WebUserPerson(String name) {
            this.name = name;
        }
        private String name;

        public String getName() {
            return name;
        }
    }

    public static class CancelledBill {

        public CancelledBill(Date createdAt, String cancellerName) {
            this.createdAt = createdAt;
            this.creater = new Creater(cancellerName);
        }
        private Date createdAt;
        private Creater creater;

        public Date getCreatedAt() {
            return createdAt;
        }

        public Creater getCreater() {
            return creater;
        }
    }
}
