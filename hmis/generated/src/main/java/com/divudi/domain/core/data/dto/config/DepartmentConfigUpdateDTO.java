package com.divudi.domain.core.data.dto.config;

import java.io.Serializable;

public class DepartmentConfigUpdateDTO implements Serializable {

    public DepartmentConfigUpdateDTO() {
    }

    public DepartmentConfigUpdateDTO(Long departmentId, String configKey, String configValue) {
        this.departmentId = departmentId;
        this.configKey = configKey;
        this.configValue = configValue;
    }

    public DepartmentConfigUpdateDTO(Long departmentId, String configKey, String configValue, String configValueType) {
        this(departmentId, configKey, configValue);
        this.configValueType = configValueType;
    }

    private static final long serialVersionUID = 1L;

    private Long departmentId;

    private String configKey;

    private String configValue;

    private String configValueType;

    public boolean isValid() {
        return departmentId != null &&
               configKey != null && !configKey.trim().isEmpty() &&
               configValue != null;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public String getConfigKey() {
        return configKey;
    }

    public void setConfigKey(String configKey) {
        this.configKey = configKey;
    }

    public String getConfigValue() {
        return configValue;
    }

    public void setConfigValue(String configValue) {
        this.configValue = configValue;
    }

    public String getConfigValueType() {
        return configValueType;
    }

    public void setConfigValueType(String configValueType) {
        this.configValueType = configValueType;
    }

    @Override
    public String toString() {
        return "DepartmentConfigUpdateDTO{" +
                "departmentId=" + departmentId +
                ", configKey='" + configKey + '\'' +
                ", configValue='" + configValue + '\'' +
                ", configValueType='" + configValueType + '\'' +
                '}';
    }
}
