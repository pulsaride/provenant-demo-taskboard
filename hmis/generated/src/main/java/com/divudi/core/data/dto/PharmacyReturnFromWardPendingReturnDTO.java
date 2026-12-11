package com.divudi.core.data.dto;

import com.divudi.core.data.Title;
import java.io.Serializable;
import java.util.Date;

public class PharmacyReturnFromWardPendingReturnDTO implements Serializable {

    public PharmacyReturnFromWardPendingReturnDTO() {
    }

    public PharmacyReturnFromWardPendingReturnDTO(Long id, String deptId, String fromDepartmentName, String createrPersonName, Long toStaffId, Title toStaffTitle, String toStaffPersonName, Date createdAt) {
        this.id = id;
        this.deptId = deptId;
        this.fromDepartmentName = fromDepartmentName;
        this.createrPersonName = createrPersonName;
        this.toStaffId = toStaffId;
        this.toStaffNameWithTitle = buildNameWithTitle(toStaffTitle, toStaffPersonName);
        this.createdAt = createdAt;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String deptId;

    private String fromDepartmentName;

    private String createrPersonName;

    private Long toStaffId;

    private String toStaffNameWithTitle;

    private Date createdAt;

    private static String buildNameWithTitle(Title title, String name) {
        String label = title != null && title.getLabel() != null ? title.getLabel().trim() : "";
        String staffName = name != null ? name.trim() : "";
        if (label.isEmpty() || staffName.isEmpty()) {
            return label + staffName;
        }
        return label + " " + staffName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDeptId() {
        return deptId;
    }

    public void setDeptId(String deptId) {
        this.deptId = deptId;
    }

    public String getFromDepartmentName() {
        return fromDepartmentName;
    }

    public void setFromDepartmentName(String fromDepartmentName) {
        this.fromDepartmentName = fromDepartmentName;
    }

    public String getCreaterPersonName() {
        return createrPersonName;
    }

    public void setCreaterPersonName(String createrPersonName) {
        this.createrPersonName = createrPersonName;
    }

    public Long getToStaffId() {
        return toStaffId;
    }

    public void setToStaffId(Long toStaffId) {
        this.toStaffId = toStaffId;
    }

    public String getToStaffNameWithTitle() {
        return toStaffNameWithTitle;
    }

    public void setToStaffNameWithTitle(String toStaffNameWithTitle) {
        this.toStaffNameWithTitle = toStaffNameWithTitle;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }
}
