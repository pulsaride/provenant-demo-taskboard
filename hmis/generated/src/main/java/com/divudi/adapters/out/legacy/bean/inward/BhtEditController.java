package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.domain.core.data.inward.EncounterRegistrationFlag;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.EncounterComponent;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterCreditCompanyFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.divudi.adapters.out.legacy.service.inward.AdmissionGuardianRules;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class BhtEditController implements Serializable, ControllerWithPatient {

    public BhtEditController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    WebUserController webUserController;

    @Inject
    BillBeanController billBean;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private AdmissionController admissionController;

    @Inject
    private InpatientEmailComposeController inpatientEmailComposeController;

    @Inject
    InwardStaffPaymentBillController inwardStaffPaymentBillController;

    @Inject
    com.divudi.bean.common.PatientController patientController;

    @Inject
    private InwardSearch inwardSearch;

    @Autowired
    @Lazy
    private AdmissionFacade ejbFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private RoomFacade roomFacade;

    @Autowired
    @Lazy
    EncounterCreditCompanyFacade encounterCreditCompanyFacade;

    @Autowired
    @Lazy
    ClinicalFindingValueFacade clinicalFindingValueFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    EmailFacade emailFacade;

    @Autowired
    @Lazy
    AuditService auditService;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    private List<PatientRoom> patientRoom;

    List<Admission> selectedItems;

    private List<Admission> items = null;

    private List<Patient> patientList;

    private Patient newPatient;

    private Admission current;

    private Patient patient;

    private boolean patientDetailsEditable;

    private boolean admissionEditFormReady;

    String selectText = "";

    String comment;

    private Institution institution;

    YearMonthDay yearMonthDay;

    private PaymentMethod paymentMethod;

    private PaymentScheme paymentScheme;

    private Speciality referringSpeciality;

    private Speciality opdSpeciality;

    private List<EncounterCreditCompany> encounterCreditCompanys;

    EncounterCreditCompany encounterCreditCompany;

    private EncounterCreditCompany newEncounterCreditCompany;

    private ClinicalFindingValue currentPatientAllergy;

    private List<ClinicalFindingValue> patientAllergies;

    private Long patientAllergiesLoadedForPatientId;

    Map<String, Object> originalAdmission;

    Map<String, Object> updatedAdmission;

    public void addPatientAllergy() {
        if (currentPatientAllergy == null) {
            JsfUtil.addErrorMessage("Please select the allergy drug.");
            return;
        }
        String allergyError = currentPatientAllergy.validateAllergyInputs();
        if (allergyError != null) {
            JsfUtil.addErrorMessage(allergyError);
            return;
        }
        currentPatientAllergy.applyAllergyInputs();
        currentPatientAllergy.setPatient(getCurrent().getPatient());
        if (currentPatientAllergy.getClinicalFindingValueType() == null) {
            currentPatientAllergy.setClinicalFindingValueType(ClinicalFindingValueType.PatientAllergy);
        }
        clinicalFindingValueFacade.createAndFlush(currentPatientAllergy);
        auditService.logEncounterAudit(current, "Patient Allergy Added", null, allergyAuditMap(currentPatientAllergy), sessionController.getLoggedUser(), "ClinicalFindingValue", currentPatientAllergy.getId());
        patientAllergies.add(currentPatientAllergy);
        currentPatientAllergy = null;
    }

    private Map<String, Object> allergyAuditMap(ClinicalFindingValue pa) {
        Map<String, Object> m = new HashMap<>();
        if (pa == null) {
            return m;
        }
        m.put("allergyType", pa.getAllergyTypeLabel());
        m.put("allergy", pa.getAllergyName());
        m.put("value", pa.getAllergyRemark());
        m.put("retired", pa.isRetired());
        return m;
    }

    public void removePatientAllergy(ClinicalFindingValue pa) {
        if (pa == null) {
            return;
        }
        Map<String, Object> before = allergyAuditMap(pa);
        pa.setRetired(true);
        clinicalFindingValueFacade.edit(pa);
        auditService.logEncounterAudit(current, "Patient Allergy Removed", before, allergyAuditMap(pa), sessionController.getLoggedUser(), "ClinicalFindingValue", pa.getId());
        patientAllergies.remove(pa);
    }

    public void savePatientAllergies() {
        if (patientAllergies == null) {
            return;
        }
        for (ClinicalFindingValue al : patientAllergies) {
            if (al.getPatient() == null) {
                al.setPatient(getCurrent().getPatient());
            }
            if (al.getId() == null) {
                clinicalFindingValueFacade.create(al);
            } else {
                clinicalFindingValueFacade.edit(al);
            }
        }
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
        patientAllergiesLoadedForPatientId = pt.getId();
    }

    public void setSelectedCompany(EncounterCreditCompany ecc) {
        current.setCreditCompany(ecc.getInstitution());
    }

    private Map<String, Object> creditCompanyAuditMap(EncounterCreditCompany ecc) {
        Map<String, Object> m = new HashMap<>();
        if (ecc == null) {
            return m;
        }
        m.put("creditCompany", ecc.getInstitution() != null ? ecc.getInstitution().getName() : null);
        m.put("creditLimit", ecc.getCreditLimit());
        m.put("policyNo", ecc.getPolicyNo());
        m.put("referenceNo", ecc.getReferanceNo());
        m.put("retired", ecc.isRetired());
        return m;
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void removeCreditCompany(EncounterCreditCompany ecc) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeCreditCompany — see lower::lir's module docs");
    }

    public void fillCreditCompaniesByPatient() {
        encounterCreditCompanys = new ArrayList<>();
        String sql = ("select ecc from EncounterCreditCompany ecc" + "  where ecc.retired=false ") + " and ecc.patientEncounter=:pEnc ";
        HashMap hm = new HashMap();
        hm.put("pEnc", current);
        encounterCreditCompanys = encounterCreditCompanyFacade.findByJpql(sql, hm);
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void addNewCreditCompany() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addNewCreditCompany — see lower::lir's module docs");
    }

    public void saveEncounterCreditCompany(EncounterCreditCompany ecc) {
        if (ecc == null) {
            return;
        }
        Map<String, Object> before = null;
        if (ecc.getId() != null) {
            EncounterCreditCompany persisted = encounterCreditCompanyFacade.findWithoutCache(ecc.getId());
            if (persisted != null) {
                before = creditCompanyAuditMap(persisted);
            }
        }
        encounterCreditCompanyFacade.edit(ecc);
        auditService.logEncounterAudit(current, "Credit Company Updated", before, creditCompanyAuditMap(ecc), sessionController.getLoggedUser(), "EncounterCreditCompany", ecc.getId());
        JsfUtil.addSuccessMessage("Saved");
    }

    public EncounterCreditCompany getNewEncounterCreditCompany() {
        if (newEncounterCreditCompany == null) {
            newEncounterCreditCompany = new EncounterCreditCompany();
        }
        return newEncounterCreditCompany;
    }

    public void setNewEncounterCreditCompany(EncounterCreditCompany newEncounterCreditCompany) {
        this.newEncounterCreditCompany = newEncounterCreditCompany;
    }

    public void resetSpecialities() {
        if (current == null) {
            return;
        }
        if (current.getOpdDoctor() != null) {
            getInwardStaffPaymentBillController().setSpeciality(current.getOpdDoctor().getSpeciality());
        }
        if (current.getReferringDoctor() != null) {
            getInwardStaffPaymentBillController().setReferringDoctorSpeciality(current.getReferringDoctor().getSpeciality());
        }
    }

    private boolean checkPaymentIsMade() {
        boolean flag = false;
        String sql = "select b from BilledBill b"
                + "  where b.retired=false "
                + " and b.patientEncounter=:pEnc "
                + " and b.cancelled=false ";
        HashMap hm = new HashMap();
        hm.put("pEnc", current);
        // The automatic admission charges (issue #23594) are not staff-added bills
        // the user has to clear first - cancelBht() reverses them itself. Leaving
        // them in would mean every admission at a hospital that configures this
        // feature could never be cancelled.
        if (current != null && current.getAdmissionChargeBatchBill() != null) {
            sql += " and (b.backwardReferenceBill is null or b.backwardReferenceBill<>:acb) ";
            hm.put("acb", current.getAdmissionChargeBatchBill());
        }
        List<Bill> bills = getBillFacade().findByJpql(sql, hm);
        if (bills.isEmpty()) {
            return flag;
        } else if (bills.size() == 1) {
            Bill b = bills.get(0);
            if (b.getSurgeryBillType() == SurgeryBillType.TimedService) {
                List<EncounterComponent> enc = getBillBean().getEncounterComponents(b);
                for (EncounterComponent e : enc) {
                    if (!e.getBillFee().getPatientItem().isRetired()) {
                        flag = true;
                    }
                }
            } else {
                flag = true;
            }
        }
        if (bills.size() > 1) {
            flag = true;
        }
        return flag;
    }

    // TODO(body: retention_calls_stubbed_member:reverseInwardServiceBill)
    private List<Bill> reverseAutomaticAdmissionCharges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reverseAutomaticAdmissionCharges — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getFlash)
    public String cancelBht() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBht — see lower::lir's module docs");
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public List<Admission> getSelectedItems() {
        selectedItems = getFacade().findByJpql(((("select c from Admission c where c.retired=false and c.discharged!=true and (c.bhtNo) like '%" + getSelectText().toUpperCase()) + "%' or (c.patient.person.name) like '%") + getSelectText().toUpperCase()) + "%' order by c.bhtNo");
        return selectedItems;
    }

    public List<Admission> completePatient(String query) {
        List<Admission> suggestions;
        String sql;
        HashMap h = new HashMap();
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((((((((("select c from Admission c " + " where c.retired=false ") + " and c.discharged=false ") + " and ((c.bhtNo) like '%") + query.toUpperCase()) + "%' ") + " or (c.patient.person.name) like '%") + query.toUpperCase()) + "%' ") + " or (c.patient.phn) =:q )") + " order by c.bhtNo";
            h.put("q", query.toUpperCase());
            suggestions = getFacade().findByJpql(sql, h, 20);
        }
        return suggestions;
    }

    public List<Admission> completePatientByInstitution(String query) {
        return admissionController.completePatientNotFinalizedByInstitution(query, getInstitution());
    }

    public void onInstitutionChange() {
        current = null;
        admissionEditFormReady = false;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<Admission> completePatientAll(String query) {
        List<Admission> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = (((((((("select c from Admission c where " + " c.retired=false ") + " and ((c.bhtNo) like '%") + query.toUpperCase()) + "%' or (c.patient.person.name) like '%") + query.toUpperCase()) + "%' or (c.patient.code) like '%") + query.toUpperCase()) + "%') ") + " order by c.bhtNo ";
            suggestions = getFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public void prepareAdd() {
        current = new Admission();
    }

    public Patient getNewPatient() {
        if (newPatient == null) {
            Person p = new Person();
            newPatient = new Patient();
            newPatient.setPerson(p);
        }
        return newPatient;
    }

    public void setNewPatient(Patient newPatient) {
        this.newPatient = newPatient;
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    public void prepereForNew() {
        patientRoom = null;
        selectedItems = null;
        items = null;
        patientList = null;
        current = null;
        admissionEditFormReady = false;
        selectText = "";
        yearMonthDay = new YearMonthDay();
        institution = sessionController.getInstitution();
    }

    @Deprecated
    public void save() {
        getPatientFacade().edit(getCurrent().getPatient());
        getPersonFacade().edit(getCurrent().getPatient().getPerson());
        getPersonFacade().edit(getCurrent().getGuardian());
        updateFirstPatientRoomAdmissionTime();
        getEjbFacade().edit(current);
        if (current.getFinalBill() != null) {
            getBillFacade().edit(current.getFinalBill());
            JsfUtil.addSuccessMessage("Final Bill Updated");
        }
        JsfUtil.addSuccessMessage("Detail Updated");
        prepereForNew();
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void saveCurrent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveCurrent — see lower::lir's module docs");
    }

    public void updateFirstPatientRoomAdmissionTime() {
        HashMap hm = new HashMap();
        String sql = "SELECT pr FROM PatientRoom pr "
                + " where pr.retired=false "
                + " and pr.patientEncounter=:pe"
                + "  order by pr.admittedAt";
        hm.put("pe", getCurrent());
        PatientRoom tmp = getPatientRoomFacade().findFirstByJpql(sql, hm);

        if (tmp == null) {
            return;
        }

        tmp.setAdmittedAt(getCurrent().getDateOfAdmission());
        getPatientRoomFacade().edit(tmp);
    }

    public void dateChangeListen() {
        getCurrent().getPatient().getPerson().setDob(CommonFunctions.guessDob(yearMonthDay));
    }

    public Admission getCurrent() {
        return current;
    }

    public String navigateToEditAdmissionDetails() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Admission to edit");
            return "";
        }
        // Re-fetch fresh from the DB. 'current' may be a stale in-memory Admission
        // carried over from a @SessionScoped bean (e.g. admissionController) that
        // was loaded earlier in the session, before other flows (room edits, etc.)
        // updated related entities such as currentPatientRoom. (Issue #20463)
        if (current.getId() != null) {
            current = getFacade().find(current.getId());
        }

        // audit: store original details
        if (current.getId() != null) {
            originalAdmission = new HashMap<>();
            admissionToAuditMap(originalAdmission, current);
        }

        admissionController.setCurrent(current);
        createPatientRoom();
        fillCreditCompaniesByPatient();
        fillCurrentPatientAllergies(current.getPatient());
        admissionEditFormReady = true;
        return "/inward/inward_edit_bht?faces-redirect=true";
    }

    public String navigateToEditPaymentDetails() {
        if (!webUserController.hasPrivilege("InwardEditPaymentDetails")) {
            JsfUtil.addErrorMessage("You are not authorized to edit payment details.");
            return "";
        }
        if (current == null) {
            JsfUtil.addErrorMessage("No Admission selected");
            return "";
        }
        if (current.getId() != null) {
            originalAdmission = new HashMap<>();
            admissionToAuditMap(originalAdmission, current);
        }
        admissionController.setCurrent(current);
        fillCreditCompaniesByPatient();
        return "/inward/inward_edit_admission_payment?faces-redirect=true";
    }

    public String navigateToCancelAdmission() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Admission selected");
            return "";
        }
        comment = null;
        createPatientRoom();
        return "/inward/inward_cancel_admission?faces-redirect=true";
    }

    public String navigateToManageAllergies() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        // Drop an entry started for another admission, so it can't be saved to that patient.
        currentPatientAllergy = null;
        fillCurrentPatientAllergies(current.getPatient());
        return "/inward/inward_manage_allergies?faces-redirect=true";
    }

    public String navigateToSendMailToCompany(EncounterCreditCompany ecc) {
        return inpatientEmailComposeController.startComposeForCreditCompany(ecc);
    }

    private void createPatientRoom() {
        HashMap hm = new HashMap();
        String sql = "SELECT pr FROM PatientRoom pr where pr.retired=false" + " and pr.patientEncounter=:pe order by pr.createdAt";
        hm.put("pe", getCurrent());
        patientRoom = getPatientRoomFacade().findByJpql(sql, hm);
    }

    public void setSelectedItems(List<Admission> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public AdmissionFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(AdmissionFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public boolean isAdmissionEditFormReady() {
        return admissionEditFormReady;
    }

    public void setCurrent(Admission current) {
        this.current = current;
        if ((current != null) && (current.getPaymentScheme() != null)) {
            paymentScheme = current.getPaymentScheme();
        } else {
            if ((((current != null) && (current.getPatient() != null)) && (current.getPatient().getPerson() != null)) && (current.getPatient().getPerson().getMembershipScheme() != null)) {
                paymentScheme = current.getPatient().getPerson().getMembershipScheme().getPaymentScheme();
            } else {
                paymentScheme = null;
            }
        }
    }

    private AdmissionFacade getFacade() {
        return ejbFacade;
    }

    public List<Admission> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Admission i where i.retired=false and i.discharged=false order by i.bhtNo";
            items = getFacade().findByJpql(temSql);
            if (items == null) {
                items = new ArrayList<Admission>();
            }
        }
        return items;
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

    public void displayDetails() {
        if ((getCurrent() == null) || (getCurrent().getId() == null)) {
            JsfUtil.addErrorMessage("Please select an admission to display details.");
            return;
        }
        current = getFacade().find(getCurrent().getId());
        if (current != null) {
            JsfUtil.addSuccessMessage("Details displayed successfully.");
        } else {
            JsfUtil.addErrorMessage("Failed to fetch admission details.");
        }
    }

    public List<Patient> getPatientList() {
        if (patientList == null) {
            String temSql;
            temSql = "SELECT i FROM Patient i where i.retired=false ";
            patientList = getPatientFacade().findByJpql(temSql);
        }
        return patientList;
    }

    public void setPatientList(List<Patient> patientList) {
        this.patientList = patientList;
    }

    public List<PatientRoom> getPatientRoom() {
        return patientRoom;
    }

    public void setPatientRoom(List<PatientRoom> patientRoom) {
        this.patientRoom = patientRoom;
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    public void setPatientRoomFacade(PatientRoomFacade patientRoomFacade) {
        this.patientRoomFacade = patientRoomFacade;
    }

    public RoomFacade getRoomFacade() {
        return roomFacade;
    }

    public void setRoomFacade(RoomFacade roomFacade) {
        this.roomFacade = roomFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public InwardStaffPaymentBillController getInwardStaffPaymentBillController() {
        return inwardStaffPaymentBillController;
    }

    public void setInwardStaffPaymentBillController(InwardStaffPaymentBillController inwardStaffPaymentBillController) {
        this.inwardStaffPaymentBillController = inwardStaffPaymentBillController;
    }

    public YearMonthDay getYearMonthDay() {
        if (yearMonthDay == null) {
            yearMonthDay = new YearMonthDay();
        }
        return yearMonthDay;
    }

    public void setYearMonthDay(YearMonthDay yearMonthDay) {
        this.yearMonthDay = yearMonthDay;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public Speciality getReferringSpeciality() {
        return referringSpeciality;
    }

    public void setReferringSpeciality(Speciality referringSpeciality) {
        this.referringSpeciality = referringSpeciality;
    }

    public Speciality getOpdSpeciality() {
        return opdSpeciality;
    }

    public void setOpdSpeciality(Speciality opdSpeciality) {
        this.opdSpeciality = opdSpeciality;
    }

    public List<EncounterCreditCompany> getEncounterCreditCompanys() {
        if (encounterCreditCompanys == null && current != null) {
            fillCreditCompaniesByPatient();
        }
        return encounterCreditCompanys;
    }

    public void setEncounterCreditCompanys(List<EncounterCreditCompany> encounterCreditCompanys) {
        this.encounterCreditCompanys = encounterCreditCompanys;
    }

    public List<ClinicalFindingValue> getPatientAllergies() {
        Patient pt = null;
        if (current != null && current.getPatient() != null) {
            pt = current.getPatient();
        } else if (admissionController.getCurrent() != null && admissionController.getCurrent().getPatient() != null) {
            pt = admissionController.getCurrent().getPatient();
        }
        if (pt == null) {
            return patientAllergies;
        }
        if (patientAllergies == null || !pt.getId().equals(patientAllergiesLoadedForPatientId)) {
            fillCurrentPatientAllergies(pt);
        }
        return patientAllergies;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getAttributes)
    public List<ClinicalFindingValue> patientAllergiesOf(Patient pt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for patientAllergiesOf — see lower::lir's module docs");
    }

    public void setPatientAllergies(List<ClinicalFindingValue> patientAllergies) {
        this.patientAllergies = patientAllergies;
    }

    public ClinicalFindingValue getCurrentPatientAllergy() {
        if (currentPatientAllergy == null) {
            currentPatientAllergy = new ClinicalFindingValue();
            currentPatientAllergy.setClinicalFindingValueType(ClinicalFindingValueType.PatientAllergy);
            currentPatientAllergy.setPatient(getPatient());
        }
        return currentPatientAllergy;
    }

    public void setCurrentPatientAllergy(ClinicalFindingValue currentPatientAllergy) {
        this.currentPatientAllergy = currentPatientAllergy;
    }

    @Override
    public Patient getPatient() {
        if (current != null) {
            patient = getCurrent().getPatient();
        }
        if (patient == null) {
            Person p = new Person();
            patient = new Patient();
            patientDetailsEditable = true;
            patient.setPerson(p);
        }
        return patient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.patient = patient;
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
        if (current == null) {
            return;
        }
        boolean autoMarkCredit = configOptionApplicationController.getBooleanValueByKey("Inward Admission - Auto Mark Claimable for Credit Admissions", false);
        if (autoMarkCredit && (current.getPaymentMethod() == PaymentMethod.Credit)) {
            current.setClaimable(true);
        }
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public void admissionToAuditMap(Map<String, Object> m, Admission o) {
        if (o == null || m == null) {
            return;
        }
        
        m.put("encounterID", o.getId());
        m.put("bhtNo", o.getBhtNo());
        m.put("bhtLong", o.getBhtLong());
        m.put("encounterType", o.getEncounterType());
        m.put("dateOfAdmission", o.getDateOfAdmission());
        m.put("paymentMethod", o.getPaymentMethod());
        m.put("paymentScheme", o.getPaymentScheme() != null ? o.getPaymentScheme().getName() : null);
        m.put("creditCompany", o.getCreditCompany() != null ? o.getCreditCompany().getName() : null);
        m.put("creditLimit", o.getCreditLimit());
        m.put("policyNo", o.getPolicyNo());
        m.put("claimable", o.isClaimable());
        if (o.getGuardian() != null) {
            m.put("guardian_nic", o.getGuardian().getNic());
            m.put("guardian_phone", o.getGuardian().getPhone());
            m.put("guardian_mobile", o.getGuardian().getMobile());
            m.put("guardian_address", o.getGuardian().getAddress());
        }
        if (o.getGuardianRelationshipToPatient() != null) {
            m.put("guardian_relationship", o.getGuardianRelationshipToPatient().getName());
        }

        if (o.getReferringConsultant() != null) {
            m.put("consultant", o.getReferringConsultant().toString());
        }
        if (o.getOpdDoctor() != null) {
            m.put("medicalOfficer", o.getOpdDoctor().toString());
        }
        if (o.getDepartment() != null) {
            m.put("department", o.getDepartment().getName());
        }
        if (o.getPatient() != null) {
            m.put("patient_ID", o.getPatient().getId());
            if (o.getPatient().getPerson() != null) {
              m.put("patient_name", o.getPatient().getPerson().getName());           
            }
        }
        if (o.getGuardian() != null) {
            m.put("guardian_name", o.getGuardian().getName());
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DischargeControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
