package com.divudi.core.data.dto;

import java.io.Serializable;

public class VmpDto implements Serializable {

    public VmpDto() {
    }

    public VmpDto(Long id, String name, String code, String descreption, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = false; // Assume not retired for backwards compatibility
        this.inactive = inactive != null ? inactive : false;
    }

    public VmpDto(Long id, String name, String code, String descreption, Boolean retired, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        // Relationship fields remain null
        this.vtmId = null;
        this.vtmName = null;
        this.dosageFormId = null;
        this.dosageFormName = null;
    }

    public VmpDto(Long id, String name, String code, String descreption, Boolean retired, Boolean inactive, Long vtmId, String vtmName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vtmId = vtmId;
        this.vtmName = vtmName;
        this.dosageFormId = null;
        this.dosageFormName = null;
    }

    public VmpDto(Long id, String name, String code, String descreption, Boolean retired, Boolean inactive, Long vtmId, String vtmName, Long dosageFormId, String dosageFormName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.descreption = descreption;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vtmId = vtmId;
        this.vtmName = vtmName;
        this.dosageFormId = dosageFormId;
        this.dosageFormName = dosageFormName;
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

    private Long dosageFormId;

    private String dosageFormName;

    private Long issueUnitId;

    private String issueUnitName;

    private Long strengthUnitId;

    private String strengthUnitName;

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

    public Boolean getInactive() {
        return inactive;
    }

    public boolean isInactive() {
        return (inactive != null) && inactive;
    }

    public void setInactive(Boolean inactive) {
        this.inactive = inactive;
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

    public Long getDosageFormId() {
        return dosageFormId;
    }

    public void setDosageFormId(Long dosageFormId) {
        this.dosageFormId = dosageFormId;
    }

    public String getDosageFormName() {
        return dosageFormName;
    }

    public void setDosageFormName(String dosageFormName) {
        this.dosageFormName = dosageFormName;
    }

    public Long getIssueUnitId() {
        return issueUnitId;
    }

    public void setIssueUnitId(Long issueUnitId) {
        this.issueUnitId = issueUnitId;
    }

    public String getIssueUnitName() {
        return issueUnitName;
    }

    public void setIssueUnitName(String issueUnitName) {
        this.issueUnitName = issueUnitName;
    }

    public Long getStrengthUnitId() {
        return strengthUnitId;
    }

    public void setStrengthUnitId(Long strengthUnitId) {
        this.strengthUnitId = strengthUnitId;
    }

    public String getStrengthUnitName() {
        return strengthUnitName;
    }

    public void setStrengthUnitName(String strengthUnitName) {
        this.strengthUnitName = strengthUnitName;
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

    public String getDosageFormDisplay() {
        if (dosageFormName != null && !dosageFormName.trim().isEmpty()) {
            return dosageFormName;
        }
        return "No Dosage Form";
    }

    @Override
    public String toString() {
        return "VmpDto{"
                + "id=" + id
                + ", name='" + name + '\''
                + ", code='" + code + '\''
                + ", retired=" + retired
                + ", vtmId=" + vtmId
                + ", vtmName='" + vtmName + '\''
                + ", dosageFormId=" + dosageFormId
                + ", dosageFormName='" + dosageFormName + '\''
                + '}';
    }
}
