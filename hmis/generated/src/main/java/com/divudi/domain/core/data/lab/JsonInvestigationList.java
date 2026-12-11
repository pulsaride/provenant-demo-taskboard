package com.divudi.domain.core.data.lab;

import java.util.ArrayList;
import java.util.List;

public class JsonInvestigationList {

    private List<JsonInvestigation> investigations;

    public List<JsonInvestigation> getInvestigations() {
        if (investigations == null) {
            investigations = new ArrayList<>();
        }
        return investigations;
    }

    public void setInvestigations(List<JsonInvestigation> investigations) {
        this.investigations = investigations;
    }
}
