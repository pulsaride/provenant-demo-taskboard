package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.GuardianRoom;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.inward.TheatreRoom;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacilityChargeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class RoomChangeController implements Serializable {

    public RoomChangeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    WebUserController webUserController;

    @Inject
    private RoomFacilityChargeController roomFacilityChargeController;

    @Inject
    BhtSummeryController bhtSummeryController;

    @Inject
    AdmissionController admissionController;

    @Inject
    NotificationController notificationController;

    @Inject
    private InwardBeanController inwardBean;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private AdmissionFacade ejbFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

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
    private RoomFacilityChargeFacade roomFacilityChargeFacade;

    private List<PatientRoom> patientRoom;

    private PatientRoom currentPatientRoom;

    private PatientRoom roomForReceipt;

    List<Admission> selectedItems;

    private Admission current;

    private Admission selectedAdmission;

    private List<Admission> items = null;

    private Institution institution;

    private List<Patient> patientList;

    String selectText = "";

    private RoomFacilityCharge newRoomFacilityCharge;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date changeAt;

    private double addLinenCharge = 0.0;

    private Consultant newConsultant;

    private Consultant newPrimeConsultant;

    public Consultant getNewConsultant() {
        return newConsultant;
    }

    public void setNewConsultant(Consultant newConsultant) {
        this.newConsultant = newConsultant;
    }

    public Consultant getNewPrimeConsultant() {
        return newPrimeConsultant;
    }

    public void setNewPrimeConsultant(Consultant newPrimeConsultant) {
        this.newPrimeConsultant = newPrimeConsultant;
    }

    public List<Admission> completePatientByInstitution(String query) {
        return admissionController.completePatientNotFinalizedByInstitution(query, getInstitution());
    }

    public List<Admission> completePatientFromWaitingRoomByInstitution(String query) {
        return admissionController.completePatientFromWaitingRoomByInstitution(query, getInstitution());
    }

    public void onInstitutionChange() {
        recreate();
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    private void saveConsultantInfo(PatientRoom patientRoom) {
        boolean hasConsultant = false;

        if (newConsultant != null || newPrimeConsultant != null) {
            StringBuilder consultantInfo = new StringBuilder();

            if (newConsultant != null && newConsultant.getPerson() != null) {
                consultantInfo.append("Consultant:")
                        .append(newConsultant.getId())
                        .append(":")
                        .append(newConsultant.getPerson().getName())
                        .append(";");
                hasConsultant = true;
            }

            if (newPrimeConsultant != null && newPrimeConsultant.getPerson() != null) {
                consultantInfo.append("PrimeConsultant:")
                        .append(newPrimeConsultant.getId())
                        .append(":")
                        .append(newPrimeConsultant.getPerson().getName())
                        .append(";");
                hasConsultant = true;
            }

            String currentDesc = patientRoom.getDescription();
            if (currentDesc == null) {
                currentDesc = "";
            }

            if (!currentDesc.isEmpty() && !currentDesc.endsWith("|")) {
                currentDesc += "|";
            }

            patientRoom.setDescription(currentDesc + consultantInfo.toString());
            getPatientRoomFacade().edit(patientRoom);

            // ADD SUCCESS MESSAGE
            if (hasConsultant) {
                StringBuilder msg = new StringBuilder("Consultant information saved");
                if (newConsultant != null) {
                    msg.append(" - Consultant: ").append(newConsultant.getPerson().getNameWithTitle());
                }
                if (newPrimeConsultant != null) {
                    msg.append(" - Prime Consultant: ").append(newPrimeConsultant.getPerson().getNameWithTitle());
                }
                JsfUtil.addSuccessMessage(msg.toString());
            }
        }
    }

    public void update(PatientRoom pR) {
        if (pR == null || pR.getRoomFacilityCharge() == null) {
            return;
        }

        pR.setCurrentAdministrationCharge(pR.getRoomFacilityCharge().getAdminstrationCharge());
        pR.setCurrentLinenCharge(pR.getRoomFacilityCharge().getLinenCharge());
        pR.setCurrentMaintananceCharge(pR.getRoomFacilityCharge().getMaintananceCharge());
        pR.setCurrentMedicalCareCharge(pR.getRoomFacilityCharge().getMedicalCareCharge());
        pR.setCurrentMoCharge(pR.getRoomFacilityCharge().getMoCharge());
        pR.setCurrentNursingCharge(pR.getRoomFacilityCharge().getNursingCharge());
        pR.setCurrentRoomCharge(pR.getRoomFacilityCharge().getRoomCharge());

        getPatientRoomFacade().edit(pR);
    }

    public String navigateToAdmitRoomFromMenu() {
        setCurrent(null);
        setSelectedAdmission(null);
        setCurrentPatientRoom(null);
        institution = sessionController.getInstitution();
        return "/inward/admit_room?faces-redirect=true";
    }

    public void selectRoomForAdmit() {
        if (selectedAdmission == null) {
            JsfUtil.addErrorMessage("No Patient Room Detected");
            return;
        }
        current = selectedAdmission;
        if (current.getCurrentPatientRoom() == null) {
            return;
        }
        setCurrentPatientRoom(current.getCurrentPatientRoom());
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void admitRoom() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for admitRoom — see lower::lir's module docs");
    }

    public void getCurrentTime() {
        if (getCurrentPatientRoom() == null) {
            JsfUtil.addErrorMessage("No Patient Room Detected");
            return;
        }
        getCurrentPatientRoom().setAdmittedAt(new Date());
    }

    // TODO(body: retention_calls_stubbed_member:recordRoomAuditEvent)
    public void remove(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for remove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void discharge(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for discharge — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void dischargeWithCurrentTime(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargeWithCurrentTime — see lower::lir's module docs");
    }

    private boolean isTheatreOpenForLastWardRoom(PatientRoom pR) {
        // A removed (retired) next room leaves the link in place, so only an
        // active next room means this is not the last ward room.
        if (pR == null || (pR.getNextRoom() != null && !pR.getNextRoom().isRetired()) || pR.getPatientEncounter() == null
                || pR instanceof TheatreRoom || pR instanceof GuardianRoom) {
            return false;
        }
        PatientEncounter admission = pR.getPatientEncounter().getParentEncounter() != null
                ? pR.getPatientEncounter().getParentEncounter() : pR.getPatientEncounter();
        PatientRoom openTheatreRoom = inwardBean.findOpenTheatreRoom(admission);
        if (openTheatreRoom == null) {
            return false;
        }
        JsfUtil.addErrorMessage(inwardBean.openTheatreRoomMessage(openTheatreRoom, "room discharge"));
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void dischargeCancel(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargeCancel — see lower::lir's module docs");
    }

    private Map<String, Object> roomStateMap(PatientRoom pr) {
        Map<String, Object> m = new LinkedHashMap<>();
        if (pr == null) {
            return m;
        }
        m.put("room", pr.getRoomFacilityCharge() != null ? pr.getRoomFacilityCharge().getName() : null);
        m.put("admittedAt", pr.getAdmittedAt());
        m.put("discharged", pr.isDischarged());
        m.put("dischargedAt", pr.getDischargedAt());
        m.put("dischargedBy", pr.getDischargedBy() != null ? pr.getDischargedBy().getName() : null);
        m.put("retired", pr.isRetired());
        return m;
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    private void recordRoomAuditEvent(PatientRoom pr, String trigger, Map<String, Object> beforeState) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recordRoomAuditEvent — see lower::lir's module docs");
    }

    public String navigateToRoomDischargeReceipt(PatientRoom pr) {
        if (pr == null) {
            JsfUtil.addErrorMessage("No room selected");
            return "";
        }
        this.roomForReceipt = pr;
        return "/inward/inward_room_discharge_receipt?faces-redirect=true";
    }

    public PatientRoom getRoomForReceipt() {
        return roomForReceipt;
    }

    public void setRoomForReceipt(PatientRoom roomForReceipt) {
        this.roomForReceipt = roomForReceipt;
    }

    // TODO(body: retention_calls_stubbed_member:recordRoomAuditEvent)
    public void removeRoom(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeRoom — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:recordRoomAuditEvent)
    public void removeGuardianRoom(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeGuardianRoom — see lower::lir's module docs");
    }

    public void recreate() {
        patientRoom = null;
        selectedItems = null;
        current = null;
        selectedAdmission = null;
        items = null;
        patientList = null;
        changeAt = null;
        newRoomFacilityCharge = null;
        currentPatientRoom = null;
        newConsultant = null;
        newPrimeConsultant = null;
    }

    private PatientRoom updatePatientRoom(PatientRoom patientRoom1) {
        if (patientRoom1 == null) {
            return null;
        }

        if (patientRoom1.getAdmittedAt() != null
                && patientRoom1.getAdmittedAt().getTime() > getChangeAt().getTime()) {
            JsfUtil.addErrorMessage("U cant discharge early date than admitted");
            return null;
        }

        patientRoom1.setDischarged(true);
        patientRoom1.setDischargedAt(getChangeAt());
        patientRoom1.setDischargedBy(getSessionController().getLoggedUser());
        getPatientRoomFacade().edit(patientRoom1);
        return patientRoom1;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void change() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for change — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void addNewRoom() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addNewRoom — see lower::lir's module docs");
    }

    public boolean errorCheck() {
        if (getNewRoomFacilityCharge().getTimedItemFee().getDurationDaysForMoCharge() == 0.0) {
            JsfUtil.addErrorMessage("Plase Add Duration Days For Mo Charge");
            return true;
        }
        if ((getNewRoomFacilityCharge().getMoChargeForAfterDuration().equals(null) || getNewRoomFacilityCharge().getMoChargeForAfterDuration().equals("")) || getNewRoomFacilityCharge().getMoChargeForAfterDuration().equals(0.0)) {
            JsfUtil.addErrorMessage("Plase Add Charge for After Duration Days");
            return true;
        }
        return false;
    }

    private PatientRoom getLastGuardianRoom() {
        HashMap hm = new HashMap();
        String sql = ("SELECT pr FROM GuardianRoom pr " + " where pr.patientEncounter=:pe ") + " order by pr.admittedAt desc";
        hm.put("pe", getCurrent());
        return getPatientRoomFacade().findFirstByJpql(sql, hm);
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void changeGurdianRoom() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeGurdianRoom — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void addNewGuardianRoom() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addNewGuardianRoom — see lower::lir's module docs");
    }

    public List<Admission> getSelectedItems() {
        selectedItems = getFacade().findByJpql(((("select c from Admission c where c.retired=false and c.discharged!=true and (c.bhtNo) like '%" + getSelectText().toUpperCase()) + "%' or (c.patient.person.name) like '%") + getSelectText().toUpperCase()) + "%' order by c.bhtNo");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Admission();
    }

    public void delete() {
        if (getCurrent() != null) {
            getCurrent().setRetired(true);
            getCurrent().setRetiredAt(new Date());
            getCurrent().setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    public void setSelectedItems(List<Admission> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        current = null;
        items = null;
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

    public Admission getCurrent() {
        return current;
    }

    public void setCurrent(Admission current) {
        this.current = current;
    }

    public Admission getSelectedAdmission() {
        return selectedAdmission;
    }

    public void setSelectedAdmission(Admission selectedAdmission) {
        this.selectedAdmission = selectedAdmission;
    }

    public void createPatientRoom() {
        HashMap hm = new HashMap();
        String sql = "SELECT pr FROM PatientRoom pr "
                + " where pr.patientEncounter=:pe "
                + " and type(pr)!=:class "
                + " order by pr.admittedAt";
        hm.put("pe", getCurrent());
        hm.put("class", GuardianRoom.class);
        patientRoom = getPatientRoomFacade().findByJpql(sql, hm);
    }

    public void createGuardianRoom() {
        HashMap hm = new HashMap();
        String sql = ("SELECT pr FROM GuardianRoom pr " + " where pr.patientEncounter=:pe ") + " order by pr.admittedAt";
        hm.put("pe", getCurrent());
        patientRoom = getPatientRoomFacade().findByJpql(sql, hm);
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
                items = new ArrayList<>();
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
        if (patientRoom == null) {
            patientRoom = new ArrayList<>();
        }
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

    public RoomFacilityCharge getNewRoomFacilityCharge() {
        return newRoomFacilityCharge;
    }

    public void setNewRoomFacilityCharge(RoomFacilityCharge newRoomFacilityCharge) {
        this.newRoomFacilityCharge = newRoomFacilityCharge;
    }

    public RoomFacilityChargeFacade getRoomFacilityChargeFacade() {
        return roomFacilityChargeFacade;
    }

    public void setRoomFacilityChargeFacade(RoomFacilityChargeFacade roomFacilityChargeFacade) {
        this.roomFacilityChargeFacade = roomFacilityChargeFacade;
    }

    public RoomFacilityChargeController getRoomFacilityChargeController() {
        return roomFacilityChargeController;
    }

    public void setRoomFacilityChargeController(RoomFacilityChargeController roomFacilityChargeController) {
        this.roomFacilityChargeController = roomFacilityChargeController;
    }

    public Date getChangeAt() {
        if (changeAt == null) {
            changeAt = Calendar.getInstance().getTime();
        }
        return changeAt;
    }

    public void setChangeAt(Date changeAt) {
        this.changeAt = changeAt;
    }

    public double getAddLinenCharge() {
        return addLinenCharge;
    }

    public void setAddLinenCharge(double addLinenCharge) {
        this.addLinenCharge = addLinenCharge;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public PatientRoom getCurrentPatientRoom() {
        return currentPatientRoom;
    }

    public void setCurrentPatientRoom(PatientRoom currentPatientRoom) {
        this.currentPatientRoom = currentPatientRoom;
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
