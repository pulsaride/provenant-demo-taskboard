package com.divudi.domain.core.data.admin;

import java.io.Serializable;

public class PrivilegeInfo implements Serializable {

    public PrivilegeInfo() {
    }

    public PrivilegeInfo(String privilegeName, String description, String usageLocation) {
        this.privilegeName = privilegeName;
        this.description = description;
        this.usageLocation = usageLocation;
    }

    public PrivilegeInfo(String privilegeName, String description) {
        this.privilegeName = privilegeName;
        this.description = description;
        this.usageLocation = null;
    }

    private static final long serialVersionUID = 1L;

    private String privilegeName;

    private String description;

    private String usageLocation;

    public String getPrivilegeName() {
        return privilegeName;
    }

    public void setPrivilegeName(String privilegeName) {
        this.privilegeName = privilegeName;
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
}
