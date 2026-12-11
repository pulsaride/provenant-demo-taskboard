package com.divudi.core.data.dto;

import java.io.Serializable;

public class AmppDto implements Serializable {

    public AmppDto() {
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.retired = retired != null ? retired : false;
        this.inactive = inactive != null ? inactive : false;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, String packUnitName) {
        this(id, name, code, retired, inactive);
        this.dblValue = dblValue;
        this.packUnitName = packUnitName;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Long ampId, String ampName) {
        this(id, name, code, retired, inactive);
        this.ampId = ampId;
        this.ampName = ampName;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, Long ampId, String ampName) {
        this(id, name, code, retired, inactive);
        this.dblValue = dblValue;
        this.ampId = ampId;
        this.ampName = ampName;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, String packUnitName, Long ampId, String ampName) {
        this(id, name, code, retired, inactive, dblValue, packUnitName);
        this.ampId = ampId;
        this.ampName = ampName;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, String packUnitName, Long ampId, String ampName, Long vmpId, String vmpName) {
        this(id, name, code, retired, inactive, dblValue, packUnitName, ampId, ampName);
        this.vmpId = vmpId;
        this.vmpName = vmpName;
    }

    public AmppDto(Long id, String name, String code, Boolean retired, Boolean inactive, Double dblValue, String packUnitName, Long ampId, String ampName, Long vmpId, String vmpName, Long vmppId, String vmppName) {
        this(id, name, code, retired, inactive, dblValue, packUnitName, ampId, ampName, vmpId, vmpName);
        this.vmppId = vmppId;
        this.vmppName = vmppName;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private Boolean retired;

    private Boolean inactive;

    private Double dblValue;

    private String packUnitName;

    private Long ampId;

    private String ampName;

    private Long vmpId;

    private String vmpName;

    private Long vmppId;

    private String vmppName;

    public String getStatusDisplay() {
        return isInactive() ? "Inactive" : "Active";
    }

    public String getStatusCssClass() {
        return isInactive() ? "badge-danger" : "badge-success";
    }

    public String getAmpDisplay() {
        return (ampName != null && !ampName.trim().isEmpty()) ? ampName : "Not linked";
    }

    public String getVmpDisplay() {
        return (vmpName != null && !vmpName.trim().isEmpty()) ? vmpName : "Not linked";
    }

    public String getVmppDisplay() {
        return (vmppName != null && !vmppName.trim().isEmpty()) ? vmppName : "Not linked";
    }

    public String getPackSizeDisplay() {
        if (dblValue != null && packUnitName != null && !packUnitName.trim().isEmpty()) {
            return dblValue + " " + packUnitName;
        } else if (dblValue != null) {
            return dblValue.toString();
        }
        return "Not specified";
    }

    public boolean isActive() {
        return !isInactive();
    }

    public boolean isInactive() {
        return (inactive != null) && inactive;
    }

    public boolean isRetired() {
        return (retired != null) && retired;
    }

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

    public void setRetired(Boolean retired) {
        this.retired = retired;
    }

    public Boolean getInactive() {
        return inactive;
    }

    public void setInactive(Boolean inactive) {
        this.inactive = inactive;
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

    public Long getAmpId() {
        return ampId;
    }

    public void setAmpId(Long ampId) {
        this.ampId = ampId;
    }

    public String getAmpName() {
        return ampName;
    }

    public void setAmpName(String ampName) {
        this.ampName = ampName;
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

    public Long getVmppId() {
        return vmppId;
    }

    public void setVmppId(Long vmppId) {
        this.vmppId = vmppId;
    }

    public String getVmppName() {
        return vmppName;
    }

    public void setVmppName(String vmppName) {
        this.vmppName = vmppName;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;

        AmppDto amppDto = (AmppDto) obj;
        return id != null ? id.equals(amppDto.id) : amppDto.id == null;
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }

    @Override
    public String toString() {
        return "AmppDto{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", code='" + code + '\'' +
                ", retired=" + retired +
                ", inactive=" + inactive +
                ", dblValue=" + dblValue +
                ", packUnitName='" + packUnitName + '\'' +
                ", ampName='" + ampName + '\'' +
                ", vmpName='" + vmpName + '\'' +
                ", vmppId=" + vmppId +
                ", vmppName='" + vmppName + '\'' +
                '}';
    }
}
