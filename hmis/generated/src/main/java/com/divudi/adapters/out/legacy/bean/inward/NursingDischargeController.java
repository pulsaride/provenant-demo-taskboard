package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.PendingLabInvestigationDTO;
import com.divudi.core.data.dto.PendingPharmacyItemDTO;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PatientItem;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class NursingDischargeController implements Serializable {

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    private final SessionController sessionController;

    private final NotificationController notificationController;

    private final InwardBeanController inwardBean;

    private PatientEncounter currentEncounter;

    private List<PendingPharmacyItemDTO> pendingPharmacyItems = new ArrayList<>();

    private List<PendingLabInvestigationDTO> pendingLabInvestigations = new ArrayList<>();

    public NursingDischargeController(SessionController sessionController, NotificationController notificationController, InwardBeanController inwardBean) {
        this.sessionController = sessionController;
        this.notificationController = notificationController;
        this.inwardBean = inwardBean;
    }

    public String navigateToNursingDischarge(PatientEncounter pe) {
        this.currentEncounter = pe;
        loadPendingPharmacyItems();
        loadPendingLabInvestigations();
        return "/inward/inward_nursing_discharge?faces-redirect=true";
    }

    public String navigateToPhysicalDischarge(PatientEncounter pe) {
        this.currentEncounter = pe;
        return "/inward/inward_physical_discharge?faces-redirect=true";
    }

    public void loadPendingPharmacyItems() {
        pendingPharmacyItems = new ArrayList<>();
        if (currentEncounter == null) {
            return;
        }
        pendingPharmacyItems.addAll(fetchPendingRequests());
        pendingPharmacyItems.addAll(fetchUnacceptedIssues());
        pendingPharmacyItems.addAll(fetchUnacceptedWardReturns());
        pendingPharmacyItems.addAll(fetchUnprocessedDirectIssueReturns());
    }

    @SuppressWarnings(value = "unchecked")
    private List<PendingPharmacyItemDTO> fetchPendingRequests() {
        String jpql = ((((((((("SELECT new com.divudi.core.data.dto.PendingPharmacyItemDTO(b.id, b.deptId, b.billDate, b.billTypeAtomic," + " COALESCE(createrPerson.name, ''), COALESCE(toDept.name, ''))") + " FROM Bill b") + " LEFT JOIN b.creater creater") + " LEFT JOIN creater.webUserPerson createrPerson") + " LEFT JOIN b.toDepartment toDept") + " WHERE b.patientEncounter = :pe") + " AND b.billTypeAtomic = :bta") + " AND b.cancelled = false") + " AND b.completed = false") + " AND b.fullyIssued = false";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        params.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);
        return (List<PendingPharmacyItemDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.DATE));
    }

    @SuppressWarnings(value = "unchecked")
    private List<PendingPharmacyItemDTO> fetchUnacceptedIssues() {
        String jpql = ((((((((((((("SELECT new com.divudi.core.data.dto.PendingPharmacyItemDTO(b.id, b.deptId, b.billDate, b.billTypeAtomic," + " COALESCE(createrPerson.name, ''), COALESCE(toDept.name, ''))") + " FROM Bill b") + " LEFT JOIN b.creater creater") + " LEFT JOIN creater.webUserPerson createrPerson") + " LEFT JOIN b.toDepartment toDept") + " WHERE b.patientEncounter = :pe") + " AND b.billTypeAtomic IN :btas") + " AND b.cancelled = false") + " AND NOT EXISTS (") + "   SELECT r FROM Bill r") + "   WHERE r.backwardReferenceBill = b") + "   AND r.billTypeAtomic = :acceptBta") + "   AND r.cancelled = false") + " )";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        params.put("btas", Arrays.asList(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD));
        params.put("acceptBta", BillTypeAtomic.ACCEPT_ISSUED_MEDICINE_INWARD);
        return (List<PendingPharmacyItemDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.DATE));
    }

    @SuppressWarnings(value = "unchecked")
    private List<PendingPharmacyItemDTO> fetchUnacceptedWardReturns() {
        String jpql = ((((((((("SELECT new com.divudi.core.data.dto.PendingPharmacyItemDTO(b.id, b.deptId, b.billDate, b.billTypeAtomic," + " COALESCE(createrPerson.name, ''), COALESCE(toDept.name, ''))") + " FROM Bill b") + " LEFT JOIN b.creater creater") + " LEFT JOIN creater.webUserPerson createrPerson") + " LEFT JOIN b.toDepartment toDept") + " WHERE b.patientEncounter = :pe") + " AND b.billTypeAtomic = :bta") + " AND b.cancelled = false") + " AND b.completed = false") + " AND b.fullyIssued = false";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        params.put("bta", BillTypeAtomic.RETURN_MEDICINE_INWARD);
        return (List<PendingPharmacyItemDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.DATE));
    }

    @SuppressWarnings(value = "unchecked")
    private List<PendingPharmacyItemDTO> fetchUnprocessedDirectIssueReturns() {
        String jpql = (((((((("SELECT new com.divudi.core.data.dto.PendingPharmacyItemDTO(b.id, b.deptId, b.billDate, b.billTypeAtomic," + " COALESCE(createrPerson.name, ''), COALESCE(toDept.name, ''))") + " FROM Bill b") + " LEFT JOIN b.creater creater") + " LEFT JOIN creater.webUserPerson createrPerson") + " LEFT JOIN b.toDepartment toDept") + " WHERE b.patientEncounter = :pe") + " AND b.billTypeAtomic = :bta") + " AND b.cancelled = false") + " AND b.checkedBy IS NULL";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        params.put("bta", BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        return (List<PendingPharmacyItemDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.DATE));
    }

    public boolean hasPendingPharmacyItems() {
        return !pendingPharmacyItems.isEmpty();
    }

    @SuppressWarnings(value = "unchecked")
    public void loadPendingLabInvestigations() {
        pendingLabInvestigations = new ArrayList<>();
        if (currentEncounter == null) {
            return;
        }
        String jpql = ((((((("SELECT new com.divudi.core.data.dto.PendingLabInvestigationDTO(" + "pi.investigation.name, pi.orderedAt, pi.status)") + " FROM PatientInvestigation pi") + " WHERE pi.encounter = :pe") + " AND pi.retired = false") + " AND (pi.cancelled = false OR pi.cancelled IS NULL)") + " AND pi.sampleSent = false") + " AND pi.billItem.bill.cancelled = false") + " AND pi.billItem.refunded = false";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        pendingLabInvestigations = (List<PendingLabInvestigationDTO>) (patientInvestigationFacade.findLightsByJpql(jpql, params, TemporalType.DATE));
    }

    public boolean hasPendingLabInvestigations() {
        return !pendingLabInvestigations.isEmpty();
    }

    private boolean hasActiveRoom() {
        String jpql = (((("SELECT COUNT(pr) FROM PatientRoom pr" + " LEFT JOIN pr.patientEncounter e") + " LEFT JOIN e.parentEncounter par") + " WHERE (e = :pe OR par = :pe)") + " AND pr.retired = false") + " AND pr.discharged = false";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        return patientRoomFacade.findLongByJpql(jpql, params) > 0;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void confirmNursingDischarge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmNursingDischarge — see lower::lir's module docs");
    }

    private Map<String, Object> nursingDischargeStateMap() {
        Map<String, Object> m = new java.util.LinkedHashMap<>();
        if (currentEncounter == null) {
            return m;
        }
        m.put("nursingDischarged", currentEncounter.isNursingDischarged());
        m.put("nursingDischargeDateTime", currentEncounter.getNursingDischargeDateTime());
        m.put("nursingDischargedBy", currentEncounter.getNursingDischargedBy() != null
                ? currentEncounter.getNursingDischargedBy().getName() : null);
        m.put("physicalDischarged", currentEncounter.isPhysicalDischarged());
        m.put("physicalDischargeDateTime", currentEncounter.getPhysicalDischargeDateTime());
        m.put("physicalDischargedBy", currentEncounter.getPhysicalDischargedBy() != null
                ? currentEncounter.getPhysicalDischargedBy().getName() : null);
        return m;
    }

    public void cancelNursingDischarge() {
        if (currentEncounter == null) {
            JsfUtil.addErrorMessage("No patient encounter loaded.");
            return;
        }
        if (!currentEncounter.isNursingDischarged()) {
            JsfUtil.addErrorMessage("Nursing discharge has not been confirmed.");
            return;
        }
        if (currentEncounter.isPhysicalDischarged()) {
            JsfUtil.addErrorMessage("Cannot cancel nursing discharge: physical discharge has already been confirmed. Cancel physical discharge first.");
            return;
        }
        Map<String, Object> before = nursingDischargeStateMap();
        currentEncounter.setNursingDischarged(Boolean.FALSE);
        currentEncounter.setNursingDischargeDateTime(null);
        currentEncounter.setNursingDischargedBy(null);
        patientEncounterFacade.edit(currentEncounter);
        auditService.logEncounterAudit(currentEncounter, "Nursing Discharge Cancelled",
                before, nursingDischargeStateMap(), sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage("Nursing discharge cancelled.");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void confirmPhysicalDischarge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmPhysicalDischarge — see lower::lir's module docs");
    }

    public void cancelPhysicalDischarge() {
        if (currentEncounter == null) {
            JsfUtil.addErrorMessage("No patient encounter loaded.");
            return;
        }
        if (!currentEncounter.isPhysicalDischarged()) {
            JsfUtil.addErrorMessage("Physical discharge has not been confirmed.");
            return;
        }
        Map<String, Object> before = nursingDischargeStateMap();
        currentEncounter.setPhysicalDischarged(Boolean.FALSE);
        currentEncounter.setPhysicalDischargeDateTime(null);
        currentEncounter.setPhysicalDischargedBy(null);
        patientEncounterFacade.edit(currentEncounter);
        auditService.logEncounterAudit(currentEncounter, "Physical Discharge Cancelled",
                before, nursingDischargeStateMap(), sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage("Physical discharge cancelled.");
    }

    public PatientEncounter getCurrentEncounter() {
        return currentEncounter;
    }

    public void setCurrentEncounter(PatientEncounter currentEncounter) {
        this.currentEncounter = currentEncounter;
    }

    public List<PendingPharmacyItemDTO> getPendingPharmacyItems() {
        return pendingPharmacyItems;
    }

    public List<PendingLabInvestigationDTO> getPendingLabInvestigations() {
        return pendingLabInvestigations;
    }
}
