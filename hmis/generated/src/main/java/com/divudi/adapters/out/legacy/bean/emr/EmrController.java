package com.divudi.adapters.out.legacy.bean.emr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.clinical.DiagnosisController;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named(value = "emrController")
@SessionScope
public class EmrController implements Serializable {

    public EmrController() {
    }

    @Inject
    DiagnosisController diagnosisController;

    private int activeIndexOfReports = 0;

    private int activeIndexOfPatientProfile = 0;

    private int activeIndexOfOpdVisit = 0;

    private int activeIndexOfSettings = 0;
    // TODO(methods_dropped_legacy_signature: onTabChange)

    public String navigateToSettings() {
        return "/emr/settings/index";
    }

    public String navigateToClinicalPatientForReceptionist() {
        return "/clinical/clinical_patient_for_receptionist.xhtml?faces-redirect=true";
    }

    public String navigateToClinicalQueue() {
        return "/clinical/clinical_queue.xhtml?faces-redirect=true";
    }

    public String navigateToClinicalReportsIndex() {
        return "/emr/reports/index.xhtml?faces-redirect=true";
    }

    public String navigateToClinicalFavouriteIndex() {
        return "/clinical/favourite_index.xhtml?faces-redirect=true";
    }

    public String navigateToClinicalAdministration() {
        return "/clinical/clinical_administration.xhtml?faces-redirect=true";
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

    public String navigateToManageDiagnoses() {
        diagnosisController.fillItems();
        return "/clinical/clinical_diagnosis?faces-redirect=true";
    }

    public String navigateToEmrAdmin() {
        return "/emr/admin/index.xhtml?faces-redirect=true";
    }

    public int getActiveIndexOfReports() {
        return activeIndexOfReports;
    }

    public void setActiveIndexOfReports(int activeIndexOfReports) {
        this.activeIndexOfReports = activeIndexOfReports;
    }

    public int getActiveIndexOfPatientProfile() {
        return activeIndexOfPatientProfile;
    }

    public void setActiveIndexOfPatientProfile(int activeIndexOfPatientProfile) {
        this.activeIndexOfPatientProfile = activeIndexOfPatientProfile;
    }

    public int getActiveIndexOfSettings() {
        return activeIndexOfSettings;
    }

    public void setActiveIndexOfSettings(int activeIndexOfSettings) {
        this.activeIndexOfSettings = activeIndexOfSettings;
    }

    public int getActiveIndexOfOpdVisit() {
        return activeIndexOfOpdVisit;
    }

    public void setActiveIndexOfOpdVisit(int activeIndexOfOpdVisit) {
        this.activeIndexOfOpdVisit = activeIndexOfOpdVisit;
    }
}
