package com.divudi.core.data.dto;

import java.io.Serializable;

public class AtmDto implements Serializable {

    public AtmDto() {
    }

    @Deprecated
    public AtmDto(Long id, String name, String code, String descreption, Boolean retired, Long vtmId, String vtmName, String departmentTypeName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.vtmId = vtmId;
        this.vtmName = vtmName;
        this.departmentTypeName = departmentTypeName;
    }

    public AtmDto(Long id, String name, String code, String descreption, Boolean retired) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.vtmId = null;
        this.vtmName = null;
    }

    public AtmDto(Long id, String name, String code, String descreption, Boolean retired, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vtmId = null;
        this.vtmName = null;
    }

    public AtmDto(Long id, String name, String code, String descreption, Boolean retired, Long vtmId, String vtmName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.vtmId = vtmId;
        this.vtmName = vtmName;
    }

    public AtmDto(Long id, String name, String code, String descreption, Boolean retired, Boolean inactive, Long vtmId, String vtmName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vtmId = vtmId;
        this.vtmName = vtmName;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private String descreption;

    private Boolean retired;

    private Boolean inactive;

    private Long vtmId;

    private String vtmName;

    private String departmentTypeName;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getDescreption() {
        return descreption;
    }

    public void setDescreption(String descreption) {
        this.descreption = descreption;
    }

    public Boolean getRetired() {
        return retired;
    }

    public boolean isRetired() {
        return (retired != null) && retired;
    }

    public void setRetired(Boolean retired) {
        this.retired = retired;
    }

    public Boolean getInactive() {
        return inactive;
    }

    public boolean isInactive() {
        return (inactive != null) && inactive;
    }

    public void setInactive(Boolean inactive) {
        this.inactive = inactive;
    }

    public Long getVtmId() {
        return vtmId;
    }

    public void setVtmId(Long vtmId) {
        this.vtmId = vtmId;
    }

    public String getVtmName() {
        return vtmName;
    }

    public void setVtmName(String vtmName) {
        this.vtmName = vtmName;
    }

    public String getDepartmentTypeName() {
        return departmentTypeName;
    }

    public void setDepartmentTypeName(String departmentTypeName) {
        this.departmentTypeName = departmentTypeName;
    }

    public String getStatusDisplay() {
        return isInactive() ? "Inactive" : "Active";
    }

    public String getStatusCssClass() {
        return isInactive() ? "badge-danger" : "badge-success";
    }

    public String getVtmDisplay() {
        if (vtmName != null && !vtmName.trim().isEmpty()) {
            return vtmName;
        }
        return "No VTM";
    }

    @Override
    public String toString() {
        return "AtmDto{"
                + "id=" + id
                + ", name='" + name + '\''
                + ", code='" + code + '\''
                + ", retired=" + retired
                + ", vtmId=" + vtmId
                + ", vtmName='" + vtmName + '\''
                + ", departmentTypeName='" + departmentTypeName + '\''
                + '}';
    }
}
