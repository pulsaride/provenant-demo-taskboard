package com.divudi.core.data.dto;

import java.io.Serializable;

public class VtmDto implements Serializable {

    public VtmDto() {
    }

    public VtmDto(Long id, String name, String code, String descreption, String instructions, Boolean retired, Boolean inactive, String departmentTypeName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.instructions = instructions;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.departmentTypeName = departmentTypeName;
    }

    public VtmDto(Long id, String name, String code, String descreption, String instructions, Boolean retired, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.instructions = instructions;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private String descreption;

    private String instructions;

    private Boolean retired;

    private Boolean inactive;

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

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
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

    @Override
    public String toString() {
        return "VtmDto{"
                + "id=" + id
                + ", name='" + name + '\''
                + ", code='" + code + '\''
                + ", retired=" + retired
                + ", departmentTypeName='" + departmentTypeName + '\''
                + '}';
    }
}
