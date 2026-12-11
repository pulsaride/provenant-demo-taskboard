package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;

@Named(value = "viewEncounterController")
@SessionScope
public class ViewEncounterController implements Serializable {

    public ViewEncounterController() {
    }

    private PatientEncounter encounter;

    public String navigateToNewEncounter() {
        if (encounter == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        String page = "/emr/opd_visit_view";
        return page;
    }

    public PatientEncounter getEncounter() {
        return encounter;
    }

    public void setEncounter(PatientEncounter encounter) {
        this.encounter = encounter;
    }
}
