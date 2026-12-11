package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.inward.Admission;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class AdmissionPatientChangeController implements Serializable, ControllerWithPatient {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    com.divudi.bean.common.PatientController patientController;

    @Inject
    AdmissionController admissionController;

    @Autowired
    @Lazy
    private AdmissionFacade admissionFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    private Admission current;

    private Patient originalPatient;

    private Patient newPatient;

    private boolean patientDetailsEditable;

    private PaymentMethod paymentMethod;

    private String selectText = "";

    private boolean showConfirmation;

    private List<ClinicalFindingValue> patientAllergies;

    private ClinicalFindingValue currentPatientAllergy;

    private Institution institution;

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade clinicalFindingValueFacade;

    public String navigateToChangeAdmissionPatient() {
        prepareForNew();
        return "/inward/inward_change_patient?faces-redirect=true";
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getFlash)
    public String navigateToChangeAdmissionPatientFromProfile() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToChangeAdmissionPatientFromProfile — see lower::lir's module docs");
    }

    public List<Admission> completeAdmission(String query) {
        List<Admission> suggestions;
        String sql;
        HashMap h = new HashMap();
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((((("select c from Admission c " + " where c.retired=false ") + " and c.discharged=false ") + " and (upper(c.bhtNo) like :qLike ") + " or upper(c.patient.person.name) like :qLike ") + " or upper(c.patient.phn) = :qExact )") + " order by c.bhtNo";
            h.put("qLike", ("%" + query.toUpperCase()) + "%");
            h.put("qExact", query.toUpperCase());
            suggestions = admissionFacade.findByJpql(sql, h, 20);
        }
        return suggestions;
    }

    public List<Admission> completeAdmissionByInstitution(String query) {
        return admissionController.completePatientNotFinalizedByInstitution(query, institution);
    }

    public void onInstitutionChange() {
        current = null;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public void loadAdmission() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select an admission");
            return;
        }
        originalPatient = current.getPatient();
        if (originalPatient == null) {
            JsfUtil.addErrorMessage("The selected admission has no patient");
            return;
        }
        newPatient = null;
        patientDetailsEditable = true;
        showConfirmation = false;
        JsfUtil.addSuccessMessage("Admission loaded. Current patient: " + originalPatient.getPerson().getName());
    }

    private boolean resolveOriginalPatient() {
        if (current != null) {
            originalPatient = current.getPatient();
        }
        return originalPatient != null;
    }

    public void prepareConfirmation() {
        if (current == null) {
            JsfUtil.addErrorMessage("No admission selected");
            return;
        }

        if (!resolveOriginalPatient()) {
            JsfUtil.addErrorMessage("The selected admission has no patient. Please select an admission first.");
            return;
        }

        if (newPatient == null || newPatient.getId() == null) {
            JsfUtil.addErrorMessage("Please select a new patient");
            return;
        }

        if (originalPatient.getId().equals(newPatient.getId())) {
            JsfUtil.addErrorMessage("The selected patient is the same as the current patient. Please select a different patient.");
            return;
        }

        showConfirmation = true;
        JsfUtil.addSuccessMessage("Please confirm the patient change");
    }

    public void fillCurrentPatientAllergies(Patient pt) {
        if (pt == null) {
            return;
        }
        patientAllergies = new ArrayList<>();
        Map params = new HashMap<>();
        String s = "SELECT c FROM ClinicalFindingValue c WHERE c.retired = false AND c.patient = :pt AND c.clinicalFindingValueType in :types";
        params.put("pt", pt);
        params.put("types", ClinicalFindingValueType.patientAllergyTypes());
        patientAllergies = clinicalFindingValueFacade.findByJpql(s, params);
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public String confirmPatientChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmPatientChange — see lower::lir's module docs");
    }

    public void cancelChange() {
        showConfirmation = false;
        newPatient = null;
        patientDetailsEditable = true;
        JsfUtil.addSuccessMessage("Operation cancelled");
    }

    public void prepareForNew() {
        current = null;
        originalPatient = null;
        newPatient = null;
        patientDetailsEditable = false;
        selectText = "";
        showConfirmation = false;
        institution = sessionController.getInstitution();
    }

    public void addPatientAllergy() {
        if (currentPatientAllergy == null) {
            return;
        }
        String allergyError = currentPatientAllergy.validateAllergyInputs();
        if (allergyError != null) {
            JsfUtil.addErrorMessage(allergyError);
            return;
        }
        currentPatientAllergy.applyAllergyInputs();
        if (patientAllergies == null) {
            patientAllergies = new ArrayList<>();
        }
        patientAllergies.add(currentPatientAllergy);
        currentPatientAllergy = null;
    }

    public void removePatientAllergy(ClinicalFindingValue pa) {
        if ((pa == null) || (patientAllergies == null)) {
            return;
        }
        patientAllergies.remove(pa);
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public Admission getCurrent() {
        return current;
    }

    public void setCurrent(Admission current) {
        this.current = current;
    }

    public Patient getOriginalPatient() {
        return originalPatient;
    }

    public void setOriginalPatient(Patient originalPatient) {
        this.originalPatient = originalPatient;
    }

    @Override
    public Patient getPatient() {
        if (newPatient == null) {
            Person p = new Person();
            newPatient = new Patient();
            newPatient.setPerson(p);
        }
        return newPatient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.newPatient = patient;
    }

    @Override
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    @Override
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    @Override
    public void listnerForPaymentMethodChange() {
    }

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public boolean isShowConfirmation() {
        return showConfirmation;
    }

    public void setShowConfirmation(boolean showConfirmation) {
        this.showConfirmation = showConfirmation;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public AdmissionFacade getAdmissionFacade() {
        return admissionFacade;
    }

    public void setAdmissionFacade(AdmissionFacade admissionFacade) {
        this.admissionFacade = admissionFacade;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public AuditService getAuditService() {
        return auditService;
    }

    public void setAuditService(AuditService auditService) {
        this.auditService = auditService;
    }

    public List<ClinicalFindingValue> getPatientAllergies() {
        if (patientAllergies == null) {
            patientAllergies = new ArrayList<>();
        }
        return patientAllergies;
    }

    public void setPatientAllergies(List<ClinicalFindingValue> patientAllergies) {
        this.patientAllergies = patientAllergies;
    }

    public ClinicalFindingValue getCurrentPatientAllergy() {
        if (currentPatientAllergy == null) {
            currentPatientAllergy = new ClinicalFindingValue();
            currentPatientAllergy.setClinicalFindingValueType(ClinicalFindingValueType.PatientAllergy);
        }
        return currentPatientAllergy;
    }

    public void setCurrentPatientAllergy(ClinicalFindingValue currentPatientAllergy) {
        this.currentPatientAllergy = currentPatientAllergy;
    }
}
