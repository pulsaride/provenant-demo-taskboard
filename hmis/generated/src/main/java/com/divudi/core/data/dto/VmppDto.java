package com.divudi.core.data.dto;

import java.io.Serializable;

public class VmppDto implements Serializable {

    public VmppDto() {
    }

    public VmppDto(Long id, String name, String code, Boolean retired, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vmpId = null;
        this.vmpName = null;
    }

    public VmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Long vmpId, String vmpName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
        this.vmpId = vmpId;
        this.vmpName = vmpName;
    }

    public VmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, String packUnitName, Long vmpId, String vmpName) {
        this(id, name, code, retired, inactive, vmpId, vmpName);
        this.dblValue = dblValue;
        this.packUnitName = packUnitName;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private Boolean retired;

    private Boolean inactive;

    private Long vmpId;

    private String vmpName;

    private Double dblValue;

    private String packUnitName;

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

    public Long getVmpId() {
        return vmpId;
    }

    public void setVmpId(Long vmpId) {
        this.vmpId = vmpId;
    }

    public String getVmpName() {
        return vmpName;
    }

    public void setVmpName(String vmpName) {
        this.vmpName = vmpName;
    }

    public Double getDblValue() {
        return dblValue;
    }

    public void setDblValue(Double dblValue) {
        this.dblValue = dblValue;
    }

    public String getPackUnitName() {
        return packUnitName;
    }

    public void setPackUnitName(String packUnitName) {
        this.packUnitName = packUnitName;
    }

    public String getStatusDisplay() {
        return isInactive() ? "Inactive" : "Active";
    }

    public String getStatusCssClass() {
        return isInactive() ? "badge-danger" : "badge-success";
    }

    public String getVmpDisplay() {
        if (vmpName != null && !vmpName.trim().isEmpty()) {
            return vmpName;
        }
        return "No VMP";
    }

    @Override
    public String toString() {
        return "VmppDto{"
                + "id=" + id
                + ", name='" + name + '\''
                + ", code='" + code + '\''
                + ", retired=" + retired
                + ", inactive=" + inactive
                + ", vmpId=" + vmpId
                + ", vmpName='" + vmpName + '\''
                + '}';
    }
}
