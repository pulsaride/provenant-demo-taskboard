package com.divudi.domain.core.data.admin;

import com.divudi.domain.core.data.OptionScope;
import java.io.Serializable;

public class ConfigOptionInfo implements Serializable {

    public ConfigOptionInfo() {
    }

    public ConfigOptionInfo(String key, String description, String usageLocation, OptionScope scope) {
        this.key = key;
        this.description = description;
        this.usageLocation = usageLocation;
        this.scope = scope;
    }

    public ConfigOptionInfo(String key, String description, OptionScope scope) {
        this.key = key;
        this.description = description;
        this.scope = scope;
        this.usageLocation = null;
    }

    private static final long serialVersionUID = 1L;

    private String key;

    private String description;

    private String usageLocation;

    private OptionScope scope;

    public String getKey() {
        return key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getUsageLocation() {
        return usageLocation;
    }

    public void setUsageLocation(String usageLocation) {
        this.usageLocation = usageLocation;
    }

    public OptionScope getScope() {
        return scope;
    }

    public void setScope(OptionScope scope) {
        this.scope = scope;
    }
}
