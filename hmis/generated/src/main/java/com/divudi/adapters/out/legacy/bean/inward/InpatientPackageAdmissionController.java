package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.InpatientPackage;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.InpatientPackageFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InpatientPackageAdmissionController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    private SessionController sessionController;

    @Inject
    private AdmissionController admissionController;

    @Autowired
    @Lazy
    private InpatientPackageFacade inpatientPackageFacade;

    private Patient patient;

    private InpatientPackage inpatientPackage;

    public List<InpatientPackage> completeInpatientPackage(String query) {
        Map<String, Object> m = new HashMap<>();
        m.put("name", "%" + (query == null ? "" : query.toUpperCase()) + "%");
        String jpql = "SELECT p FROM InpatientPackage p"
                + " WHERE p.retired = false"
                + " AND UPPER(p.name) LIKE :name"
                + " ORDER BY p.name";
        return inpatientPackageFacade.findByJpql(jpql, m, 15);
    }

    public String navigatePackageAdmit() {
        if ((inpatientPackage == null) || (inpatientPackage.getId() == null)) {
            JsfUtil.addErrorMessage("Please select an Inpatient Package");
            return "";
        }
        Admission ad = new Admission();
        ad.setDateOfAdmission(CommonFunctions.getCurrentDateTime());
        ad.setPatient(patient);
        ad.setAdmissionType(inpatientPackage.getAdmissionType());
        ad.setInpatientPackage(inpatientPackage);
        admissionController.setCurrent(ad);
        admissionController.setPrintPreview(false);
        admissionController.setAdmittingProcessStarted(false);
        admissionController.setPatientRoom(new PatientRoom());
        admissionController.setPatientAllergies(null);
        admissionController.setCurrentReservation(null);
        admissionController.setAppointmentBill(null);
        admissionController.setBhtText("");
        admissionController.bhtNumberCalculation();
        admissionController.cancelActiveAdmissionWarning();
        patient = null;
        inpatientPackage = null;
        return "/inward/inward_admission?faces-redirect=true";
    }

    public String navigateToPackageAdmitFromMenu() {
        patient = null;
        inpatientPackage = null;
        return "/inward/package_admit?faces-redirect=true";
    }

    public InpatientPackage getInpatientPackage() {
        return inpatientPackage;
    }

    public void setInpatientPackage(InpatientPackage inpatientPackage) {
        this.inpatientPackage = inpatientPackage;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }
}
