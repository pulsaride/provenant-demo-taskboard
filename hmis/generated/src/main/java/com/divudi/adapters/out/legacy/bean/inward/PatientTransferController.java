package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.inward.TheatreOccupancyStatus;
import com.divudi.domain.core.data.inward.TheatreTransferType;
import com.divudi.domain.core.data.inward.TransferRequestStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.PatientTransferRequest;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.inward.TheatreRoom;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientTransferRequestFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class PatientTransferController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    private RoomFacilityChargeController roomFacilityChargeController;

    @Inject
    private InwardBeanController inwardBean;

    @Inject
    private AdmissionController admissionController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private AdmissionFacade admissionFacade;

    @Autowired
    @Lazy
    private PatientTransferRequestFacade patientTransferRequestFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    private Admission current;

    private Institution institution;

    private RoomFacilityCharge targetRoomFacilityCharge;

    private String notes;

    private List<PatientTransferRequest> pendingRequests;

    private Date acceptedAt;

    private PatientTransferRequest lastInitiatedRequest;

    private List<PatientTransferRequest> pendingRequestsForAdmission;

    private List<PatientTransferRequest> currentAdmissionRequests;

    private Bill selectedSurgeryBill;

    private List<Bill> surgeryBillsForCurrentAdmission;

    private List<RoomFacilityCharge> theatreRoomsForCurrentInstitution;

    private List<PatientTransferRequest> pendingTheatreRequests;

    private List<PatientTransferRequest> inTheatreRequests;

    private List<PatientTransferRequest> pendingReturnRequests;

    private PatientTransferRequest currentTheatreRequest;

    private PatientTransferRequest currentTheatreReturnRequest;

    public List<Admission> completePatientByInstitution(String query) {
        return admissionController.completePatientNotFinalizedByInstitution(query, getInstitution());
    }

    public void onInstitutionChange() {
        current = null;
        targetRoomFacilityCharge = null;
        notes = null;
        lastInitiatedRequest = null;
        currentAdmissionRequests = null;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public String navigateToInitiateTransfer() {
        current = null;
        targetRoomFacilityCharge = null;
        notes = null;
        lastInitiatedRequest = null;
        currentAdmissionRequests = null;
        institution = sessionController.getInstitution();
        return "/inward/inward_transfer_initiate?faces-redirect=true";
    }

    public String navigateToInitiateTransferForAdmission(Admission admission) {
        current = admission;
        targetRoomFacilityCharge = null;
        notes = null;
        lastInitiatedRequest = null;
        currentAdmissionRequests = null;
        onPatientSelected();
        return "/inward/inward_transfer_initiate?faces-redirect=true";
    }

    public String navigateToPatientAccept() {
        loadPendingForDepartment();
        loadPendingReturnsForWard();
        return "/inward/inward_patient_accept?faces-redirect=true";
    }

    public String navigateToPatientAcceptForAdmission(Admission admission) {
        if (admission == null) {
            JsfUtil.addErrorMessage("No patient selected.");
            return "";
        }
        current = admission;
        loadPendingForAdmission(admission);
        return "/inward/inward_patient_accept_single?faces-redirect=true";
    }

    public void onPatientSelected() {
        lastInitiatedRequest = null;
        targetRoomFacilityCharge = null;
        notes = null;
        loadCurrentAdmissionRequests();
    }

    private void loadCurrentAdmissionRequests() {
        if (current == null) {
            currentAdmissionRequests = new ArrayList<>();
            return;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", current);
        String jpql = (("SELECT r FROM PatientTransferRequest r " + "WHERE r.admission = :admission ") + "AND r.retired = false ") + "ORDER BY r.initiatedAt DESC";
        currentAdmissionRequests = patientTransferRequestFacade.findByJpql(jpql, params);
        if (currentAdmissionRequests == null) {
            currentAdmissionRequests = new ArrayList<>();
        }
    }

    public boolean isHasPendingRequest() {
        if (currentAdmissionRequests == null) {
            return false;
        }
        return currentAdmissionRequests.stream()
                .anyMatch(r -> r.getStatus() == TransferRequestStatus.PENDING);
    }

    public PatientTransferRequest getPendingRequestForCurrent() {
        if (currentAdmissionRequests == null) {
            return null;
        }
        return currentAdmissionRequests.stream()
                .filter(r -> r.getStatus() == TransferRequestStatus.PENDING)
                .findFirst()
                .orElse(null);
    }

    public boolean isPatientInDifferentDepartment() {
        if (current == null) {
            return false;
        }
        PatientRoom currentRoom = current.getCurrentPatientRoom();
        if (currentRoom == null || currentRoom.getRoomFacilityCharge() == null) {
            return false;
        }
        Department patientDept = currentRoom.getRoomFacilityCharge().getDepartment();
        if (patientDept == null || patientDept.getId() == null) {
            return false;
        }
        Department userDept = sessionController.getDepartment();
        if (userDept == null || userDept.getId() == null) {
            // Cannot determine user's department — allow transfer
            return false;
        }
        return !patientDept.getId().equals(userDept.getId());
    }

    public boolean isCanInitiateTransfer() {
        if (current == null) {
            return false;
        }
        if (isPatientInDifferentDepartment()) {
            return false;
        }
        if (isHasPendingRequest()) {
            return false;
        }
        return true;
    }

    private java.util.Map<String, Object> transferAuditMap(PatientTransferRequest req) {
        java.util.Map<String, Object> m = new java.util.LinkedHashMap<>();
        if (req == null) {
            return m;
        }
        m.put("status", req.getStatus());
        m.put("theatreTransferType", req.getTheatreTransferType());
        m.put("theatreOccupancyStatus", req.getTheatreOccupancyStatus());
        m.put("fromRoom", req.getFromPatientRoom() != null && req.getFromPatientRoom().getRoomFacilityCharge() != null
                ? req.getFromPatientRoom().getRoomFacilityCharge().getName() : null);
        m.put("toRoom", req.getToRoomFacilityCharge() != null ? req.getToRoomFacilityCharge().getName() : null);
        m.put("notes", req.getNotes());
        return m;
    }

    private void auditTransfer(PatientTransferRequest req, String trigger, java.util.Map<String, Object> before) {
        auditService.logEncounterAudit(req != null ? req.getAdmission() : null, trigger,
                before, transferAuditMap(req), sessionController.getLoggedUser(),
                "PatientTransferRequest", req != null ? req.getId() : null);
    }

    public void initiateTransfer() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a patient first.");
            return;
        }
        if (targetRoomFacilityCharge == null) {
            JsfUtil.addErrorMessage("Please select a target room.");
            return;
        }
        // Re-query DB to prevent race conditions with concurrent sessions
        loadCurrentAdmissionRequests();
        if (!isCanInitiateTransfer()) {
            JsfUtil.addErrorMessage("Transfer cannot be initiated for this patient.");
            return;
        }
        // Reject same-room transfers
        PatientRoom currentRoom = current.getCurrentPatientRoom();
        if (currentRoom != null
                && currentRoom.getRoomFacilityCharge() != null
                && currentRoom.getRoomFacilityCharge().getId() != null
                && targetRoomFacilityCharge.getId() != null
                && currentRoom.getRoomFacilityCharge().getId().equals(targetRoomFacilityCharge.getId())) {
            JsfUtil.addErrorMessage("Please select a different target room.");
            return;
        }

        PatientTransferRequest req = new PatientTransferRequest();
        req.setAdmission(current);
        req.setFromPatientRoom(current.getCurrentPatientRoom());
        req.setToRoomFacilityCharge(targetRoomFacilityCharge);
        req.setStatus(TransferRequestStatus.PENDING);
        req.setInitiatedAt(new Date());
        req.setInitiatedBy(sessionController.getLoggedUser());
        req.setCreatedAt(new Date());
        req.setCreater(sessionController.getLoggedUser());
        req.setNotes(notes);
        patientTransferRequestFacade.createAndFlush(req);
        lastInitiatedRequest = req;
        auditTransfer(req, "Transfer Initiated", null);

        JsfUtil.addSuccessMessage("Transfer initiated successfully.");
        targetRoomFacilityCharge = null;
        notes = null;
        loadCurrentAdmissionRequests();
    }

    public void cancelPendingAndReopen(PatientTransferRequest req) {
        if (req == null || req.getId() == null) {
            return;
        }
        // Re-fetch from DB to avoid acting on a stale session copy
        PatientTransferRequest persisted = patientTransferRequestFacade.find(req.getId());
        if (persisted == null || persisted.getStatus() != TransferRequestStatus.PENDING) {
            lastInitiatedRequest = null;
            loadCurrentAdmissionRequests();
            JsfUtil.addErrorMessage("This transfer request is no longer pending and cannot be cancelled.");
            return;
        }
        java.util.Map<String, Object> beforeCancel = transferAuditMap(persisted);
        persisted.setStatus(TransferRequestStatus.CANCELLED);
        persisted.setCancelledAt(new Date());
        persisted.setCancelledBy(sessionController.getLoggedUser());
        patientTransferRequestFacade.edit(persisted);
        auditTransfer(persisted, "Transfer Cancelled", beforeCancel);
        lastInitiatedRequest = null;
        loadCurrentAdmissionRequests();
        JsfUtil.addSuccessMessage("Transfer request cancelled. You may now initiate a new one.");
    }

    public void startNewTransfer() {
        lastInitiatedRequest = null;
        targetRoomFacilityCharge = null;
        notes = null;
    }

    public void acceptTransfer(PatientTransferRequest req) {
        if (req == null || req.getId() == null) {
            return;
        }
        // Re-fetch and atomically claim PENDING to prevent a double-accept (double-click,
        // two sessions) from both creating a PatientRoom for the same request — mirrors
        // the reload-by-ID pattern already used in cancelPendingAndReopen()/acceptInTheatre().
        PatientTransferRequest persisted = patientTransferRequestFacade.find(req.getId());
        if (persisted == null || persisted.getStatus() != TransferRequestStatus.PENDING) {
            loadPendingForDepartment();
            JsfUtil.addErrorMessage("This transfer request is no longer pending and cannot be accepted.");
            return;
        }
        if (persisted.getTheatreTransferType() == TheatreTransferType.SEND_TO_THEATRE) {
            JsfUtil.addErrorMessage("This is a theatre transfer request. Use \"Accept Theatre Patient\" instead.");
            loadPendingForDepartment();
            return;
        }

        java.util.Map<String, Object> beforeAccept = transferAuditMap(persisted);
        Date effectiveAt = persisted.getAcceptedAt() != null ? persisted.getAcceptedAt() : new Date();
        persisted.setAcceptedAt(effectiveAt);
        // Claim PENDING immediately so a concurrent accept sees ACCEPTED and bails out above.
        persisted.setStatus(TransferRequestStatus.ACCEPTED);
        persisted.setAcceptedBy(sessionController.getLoggedUser());
        patientTransferRequestFacade.edit(persisted);

        if (persisted.getFromPatientRoom() == null) {
            // Admission handover. When the admission-time room selection already
            // created and set this same room as current (Issue #23145), the room's
            // admittedAt is still stamped with the admission's dateOfAdmission from
            // that earlier save — before this accept step ran. Room-charge billing
            // (BhtSummeryController.getCharge()) reads admittedAt as the start of the
            // billing clock, so correct it here to the real accept time. Otherwise
            // (e.g. the room was assigned later via a manually initiated transfer with
            // no prior room), no PatientRoom has ever been created for this admission,
            // so currentPatientRoom must be set here or it stays null forever and the
            // "Current Department" search (#22382) can never find the patient. (#23377)
            Admission admission = persisted.getAdmission();
            PatientRoom existingCurrentRoom = admission.getCurrentPatientRoom();
            RoomFacilityCharge targetRoomFacilityCharge = persisted.getToRoomFacilityCharge();
            boolean alreadyInTargetRoom = existingCurrentRoom != null
                    && existingCurrentRoom.getRoomFacilityCharge() != null
                    && targetRoomFacilityCharge != null
                    && existingCurrentRoom.getRoomFacilityCharge().getId() != null
                    && existingCurrentRoom.getRoomFacilityCharge().getId().equals(targetRoomFacilityCharge.getId());
            if (!alreadyInTargetRoom && targetRoomFacilityCharge != null) {
                PatientRoom newPatientRoom = new PatientRoom();
                newPatientRoom = inwardBean.savePatientRoom(
                        newPatientRoom,
                        targetRoomFacilityCharge,
                        admission,
                        effectiveAt,
                        sessionController.getLoggedUser());
                admission.setCurrentPatientRoom(newPatientRoom);
            } else if (alreadyInTargetRoom) {
                stampAcceptedRoomTiming(existingCurrentRoom, effectiveAt, sessionController.getLoggedUser());
                patientRoomFacade.edit(existingCurrentRoom);
            }
            admission.setRoomAdmitted(true);
            admissionFacade.edit(admission);
        } else {
            // Ward-to-ward transfer
            PatientRoom fromPatientRoom = persisted.getFromPatientRoom();
            fromPatientRoom.setDischarged(true);
            fromPatientRoom.setDischargedAt(effectiveAt);
            fromPatientRoom.setDischargedBy(sessionController.getLoggedUser());
            patientRoomFacade.edit(fromPatientRoom);

            PatientRoom newPatientRoom = new PatientRoom();
            newPatientRoom = inwardBean.savePatientRoom(
                    newPatientRoom,
                    fromPatientRoom,
                    persisted.getToRoomFacilityCharge(),
                    persisted.getAdmission(),
                    effectiveAt,
                    sessionController.getLoggedUser());

            fromPatientRoom.setNextRoom(newPatientRoom);
            patientRoomFacade.edit(fromPatientRoom);

            persisted.getAdmission().setCurrentPatientRoom(newPatientRoom);
            admissionFacade.edit(persisted.getAdmission());
        }

        auditTransfer(persisted, "Transfer Accepted", beforeAccept);

        loadPendingForDepartment();
        JsfUtil.addSuccessMessage("Patient accepted successfully.");
    }

    static void stampAcceptedRoomTiming(PatientRoom room, Date acceptedAt, WebUser acceptedBy) {
        room.setAdmittedAt(acceptedAt);
        room.setAddmittedBy(acceptedBy);
    }

    public void cancelTransfer(PatientTransferRequest req) {
        if (req == null) {
            return;
        }
        java.util.Map<String, Object> beforeCancel = transferAuditMap(req);
        req.setStatus(TransferRequestStatus.CANCELLED);
        req.setCancelledAt(new Date());
        req.setCancelledBy(sessionController.getLoggedUser());
        patientTransferRequestFacade.edit(req);
        auditTransfer(req, "Transfer Cancelled", beforeCancel);
        loadPendingForDepartment();
        JsfUtil.addSuccessMessage("Transfer request cancelled.");
    }

    public void acceptTransferForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        acceptTransfer(req);
        loadPendingForAdmission(admission);
    }

    public void cancelTransferForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        cancelTransfer(req);
        loadPendingForAdmission(admission);
    }

    public boolean isHasPendingRequestsForDepartment() {
        Department userDept = sessionController.getDepartment();
        if (userDept == null) {
            return false;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("department", userDept);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.status = :status "
                + "AND r.toRoomFacilityCharge.department = :department "
                + "AND r.theatreTransferType IS NULL "
                + "AND r.retired = false";
        List<PatientTransferRequest> result = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return result != null && !result.isEmpty();
    }

    public boolean isHasPendingTheatreRequestsForDepartment() {
        Department userDept = sessionController.getDepartment();
        if (userDept == null) {
            return false;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("department", userDept);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.status = :status "
                + "AND r.theatreTransferType = :type "
                + "AND r.toRoomFacilityCharge.department = :department "
                + "AND r.retired = false";
        List<PatientTransferRequest> result = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return result != null && !result.isEmpty();
    }

    public void loadPendingForDepartment() {
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("department", sessionController.getDepartment());
        String jpql = (((("SELECT r FROM PatientTransferRequest r " + "WHERE r.status = :status ") + "AND r.toRoomFacilityCharge.department = :department ") + "AND r.theatreTransferType IS NULL ") + "AND r.retired = false ") + "ORDER BY r.initiatedAt";
        pendingRequests = patientTransferRequestFacade.findByJpql(jpql, params);
        if (pendingRequests == null) {
            pendingRequests = new ArrayList<>();
        }
    }

    private void loadPendingForAdmission(Admission admission) {
        if (admission == null) {
            pendingRequestsForAdmission = new ArrayList<>();
            return;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("admission", admission);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.status = :status "
                + "AND r.admission = :admission "
                + "AND r.theatreTransferType IS NULL "
                + "AND r.retired = false "
                + "ORDER BY r.initiatedAt";
        pendingRequestsForAdmission = patientTransferRequestFacade.findByJpql(jpql, params);
        if (pendingRequestsForAdmission == null) {
            pendingRequestsForAdmission = new ArrayList<>();
        }
        for (PatientTransferRequest req : pendingRequestsForAdmission) {
            if (req.getAcceptedAt() == null) {
                req.setAcceptedAt(new Date());
            }
        }
    }

    public List<PatientTransferRequest> getPendingRequestsForAdmission() {
        if (pendingRequestsForAdmission == null) {
            pendingRequestsForAdmission = new ArrayList<>();
        }
        return pendingRequestsForAdmission;
    }

    public Date getAcceptedAt() {
        if (acceptedAt == null) {
            acceptedAt = new Date();
        }
        return acceptedAt;
    }

    public void setAcceptedAt(Date acceptedAt) {
        this.acceptedAt = acceptedAt;
    }

    public Admission getCurrent() {
        return current;
    }

    public void setCurrent(Admission current) {
        this.current = current;
    }

    public RoomFacilityCharge getTargetRoomFacilityCharge() {
        return targetRoomFacilityCharge;
    }

    public void setTargetRoomFacilityCharge(RoomFacilityCharge targetRoomFacilityCharge) {
        this.targetRoomFacilityCharge = targetRoomFacilityCharge;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public List<PatientTransferRequest> getPendingRequests() {
        if (pendingRequests == null) {
            pendingRequests = new ArrayList<>();
        }
        return pendingRequests;
    }

    public void setPendingRequests(List<PatientTransferRequest> pendingRequests) {
        this.pendingRequests = pendingRequests;
    }

    public PatientTransferRequest getLastInitiatedRequest() {
        return lastInitiatedRequest;
    }

    public void setLastInitiatedRequest(PatientTransferRequest lastInitiatedRequest) {
        this.lastInitiatedRequest = lastInitiatedRequest;
    }

    public List<PatientTransferRequest> getCurrentAdmissionRequests() {
        if (currentAdmissionRequests == null) {
            currentAdmissionRequests = new ArrayList<>();
        }
        return currentAdmissionRequests;
    }

    public List<PatientTransferRequest> getPendingRequestForCurrentAsList() {
        PatientTransferRequest req = getPendingRequestForCurrent();
        List<PatientTransferRequest> list = new ArrayList<>();
        if (req != null) {
            list.add(req);
        }
        return list;
    }

    public String navigateToSendToTheatre(Admission admission) {
        current = admission;
        targetRoomFacilityCharge = null;
        selectedSurgeryBill = null;
        notes = null;
        surgeryBillsForCurrentAdmission = loadSurgeryBillsForAdmission(admission);
        theatreRoomsForCurrentInstitution = roomFacilityChargeController.findTheatreRoomsForInstitution(sessionController.getInstitution());
        return "/inward/inward_send_to_theatre?faces-redirect=true";
    }

    public String navigateToTheatreAccept() {
        loadPendingForTheatre();
        loadInTheatreRequests();
        return "/theater/theatre_patient_accept?faces-redirect=true";
    }

    public void sendToTheatre() {
        // This bean is @SessionScoped, so two browser tabs sharing one
        // session can have their requests processed concurrently against
        // the SAME bean instance. Snapshotting these fields into locals up
        // front - and using only the locals for the rest of this method -
        // closes that window: a concurrent request mutating current/
        // selectedSurgeryBill/etc. after this point can no longer cause the
        // validated admission/bill/room/notes to diverge from what actually
        // gets persisted below.
        Admission admission = current;
        Bill surgeryBill = selectedSurgeryBill;
        RoomFacilityCharge targetRoom = targetRoomFacilityCharge;
        String transferNotes = notes;

        if (admission == null) {
            JsfUtil.addErrorMessage("No patient selected.");
            return;
        }
        if (targetRoom == null) {
            JsfUtil.addErrorMessage("Please select a theatre room.");
            return;
        }
        // A stale postback from a different browser tab could carry a
        // surgeryBill left over from a DIFFERENT admission's send-to-theatre
        // page (current gets reset per navigation, but two tabs sharing the
        // same session can race). Since acceptInTheatre() uses
        // surgeryBill.getProcedure() to attribute the theatre room (and its
        // charges), a mismatched bill here would misattribute a totally
        // different patient's surgery - reject and clear rather than
        // silently trusting client state.
        if (surgeryBill != null
                && (surgeryBill.getPatientEncounter() == null
                || surgeryBill.getPatientEncounter().getId() == null
                || !surgeryBill.getPatientEncounter().getId().equals(admission.getId()))) {
            JsfUtil.addErrorMessage("Selected surgery does not belong to this admission. Please re-select.");
            selectedSurgeryBill = null;
            return;
        }
        PatientTransferRequest existing = findActiveSendToTheatreRequest(admission, surgeryBill);
        if (existing != null) {
            JsfUtil.addErrorMessage(surgeryBill != null
                    ? "This surgery already has an active theatre transfer in progress."
                    : "This patient already has an active theatre transfer in progress.");
            return;
        }
        // findActiveSendToTheatreRequestForReturn resolves a return request's
        // matching SEND_TO_THEATRE row by surgery bill alone, not by the exact
        // originating request - so if this surgery already has a pending
        // (not yet accepted) return-to-ward, a new send now would create a
        // second SEND_TO_THEATRE row for the same surgery bill, and accepting
        // that pending return afterwards could resolve to the wrong (new) row
        // instead of the one it actually belongs to. Block re-sending until
        // the pending return is accepted.
        if (hasPendingReturnRequest(admission, surgeryBill)) {
            JsfUtil.addErrorMessage(surgeryBill != null
                    ? "This surgery has a return-to-ward request awaiting acceptance. Please accept it before sending to theatre again."
                    : "This patient has a return-to-ward request awaiting acceptance. Please accept it before sending to theatre again.");
            return;
        }
        PatientTransferRequest req = new PatientTransferRequest();
        req.setAdmission(admission);
        req.setFromPatientRoom(admission.getCurrentPatientRoom());
        req.setToRoomFacilityCharge(targetRoom);
        req.setTheatreTransferType(TheatreTransferType.SEND_TO_THEATRE);
        req.setTheatreOccupancyStatus(TheatreOccupancyStatus.SENT_TO_THEATRE);
        req.setSurgeryBill(surgeryBill);
        req.setStatus(TransferRequestStatus.PENDING);
        req.setNotes(transferNotes);
        req.setInitiatedAt(new Date());
        req.setInitiatedBy(sessionController.getLoggedUser());
        req.setCreatedAt(new Date());
        req.setCreater(sessionController.getLoggedUser());
        patientTransferRequestFacade.createAndFlush(req);
        lastInitiatedRequest = req;
        auditTransfer(req, "Sent To Theatre", null);
        JsfUtil.addSuccessMessage("Patient sent to theatre successfully.");
        targetRoomFacilityCharge = null;
        selectedSurgeryBill = null;
        notes = null;
    }

    public void acceptInTheatre(PatientTransferRequest req) {
        if (req == null || req.getId() == null) {
            return;
        }
        PatientTransferRequest persisted = patientTransferRequestFacade.find(req.getId());
        if (persisted == null || persisted.getStatus() != TransferRequestStatus.PENDING) {
            JsfUtil.addErrorMessage("This request is no longer pending.");
            loadPendingForTheatre();
            return;
        }
        java.util.Map<String, Object> beforeTheatreAccept = transferAuditMap(persisted);
        persisted.setStatus(TransferRequestStatus.ACCEPTED);
        persisted.setAcceptedAt(new Date());
        persisted.setAcceptedBy(sessionController.getLoggedUser());
        persisted.setTheatreOccupancyStatus(TheatreOccupancyStatus.RECEIVED_IN_THEATRE);

        if (persisted.getTheatreRoom() == null) {
            // Attribute the theatre stay to the specific surgery's own
            // procedure encounter (a child of the admission created by
            // SurgeryBillController) when one was selected on Send to
            // Theatre, so per-surgery room charges can be computed
            // (SurgeryCostReportController.enrichRoomCharges). Falls back to
            // the admission itself when no surgery bill was selected (the
            // "Surgery (optional)" field on the send-to-theatre form), and
            // final-bill totals (InwardBeanController.getRoomCharge et al.)
            // already sum admission + all child encounters via
            // fetchChildPatientEncounter, so this doesn't change what the
            // final bill charges - only how it's broken down per surgery.
            PatientEncounter theatreRoomEncounter = (persisted.getSurgeryBill() != null
                    && persisted.getSurgeryBill().getProcedure() != null)
                    ? persisted.getSurgeryBill().getProcedure()
                    : persisted.getAdmission();
            // Theatre charges (BhtSummeryController.getCharge()) read admittedAt as the
            // start of the billing clock, same as ward rooms. Use the real theatre-accept
            // time (just stamped above) rather than initiatedAt (the "Send to Theatre"
            // click), or theatre charges would accrue from send time instead of accept
            // time. See developer_docs/billing/room-charge-accept-time.md.
            TheatreRoom theatreRoom = new TheatreRoom();
            theatreRoom = (TheatreRoom) inwardBean.savePatientRoom(
                    theatreRoom,
                    null,
                    persisted.getToRoomFacilityCharge(),
                    theatreRoomEncounter,
                    persisted.getAcceptedAt(),
                    sessionController.getLoggedUser());
            persisted.setTheatreRoom(theatreRoom);
        }

        patientTransferRequestFacade.edit(persisted);
        auditTransfer(persisted, "Theatre Patient Accepted", beforeTheatreAccept);
        loadPendingForTheatre();
        loadInTheatreRequests();
        JsfUtil.addSuccessMessage("Patient accepted in theatre.");
    }

    public void markInTheatre(PatientTransferRequest req) {
        if (req == null || req.getId() == null) {
            return;
        }
        PatientTransferRequest persisted = patientTransferRequestFacade.find(req.getId());
        if (persisted == null) {
            return;
        }
        if (persisted.getTheatreOccupancyStatus() != TheatreOccupancyStatus.RECEIVED_IN_THEATRE) {
            JsfUtil.addErrorMessage("Patient must be in RECEIVED_IN_THEATRE status to mark as In Theatre.");
            return;
        }
        java.util.Map<String, Object> beforeInTheatre = transferAuditMap(persisted);
        persisted.setTheatreOccupancyStatus(TheatreOccupancyStatus.IN_THEATRE);
        if (persisted.getProcedureStartAt() == null) {
            persisted.setProcedureStartAt(new Date());
        }
        patientTransferRequestFacade.edit(persisted);
        auditTransfer(persisted, "Marked In Theatre", beforeInTheatre);
        loadPendingForTheatre();
        loadInTheatreRequests();
        JsfUtil.addSuccessMessage("Patient marked as In Theatre.");
    }

    public void markProcedureCompleted(PatientTransferRequest req) {
        if (req == null || req.getId() == null) {
            return;
        }
        PatientTransferRequest persisted = patientTransferRequestFacade.find(req.getId());
        if (persisted == null) {
            return;
        }
        if (persisted.getTheatreOccupancyStatus() != TheatreOccupancyStatus.IN_THEATRE) {
            JsfUtil.addErrorMessage("Patient must be IN_THEATRE status to mark procedure as completed.");
            return;
        }
        java.util.Map<String, Object> beforeCompleted = transferAuditMap(persisted);
        persisted.setTheatreOccupancyStatus(TheatreOccupancyStatus.PROCEDURE_COMPLETED);
        if (persisted.getProcedureEndAt() == null) {
            persisted.setProcedureEndAt(new Date());
        }
        patientTransferRequestFacade.edit(persisted);
        auditTransfer(persisted, "Procedure Completed", beforeCompleted);
        loadPendingForTheatre();
        loadInTheatreRequests();
        JsfUtil.addSuccessMessage("Procedure marked as completed.");
    }

    public void returnToWard(PatientTransferRequest theatreReq) {
        if (theatreReq == null || theatreReq.getId() == null) {
            return;
        }
        PatientTransferRequest persisted = patientTransferRequestFacade.find(theatreReq.getId());
        if (persisted == null) {
            return;
        }
        TheatreOccupancyStatus currentStatus = persisted.getTheatreOccupancyStatus();
        if (currentStatus != TheatreOccupancyStatus.PROCEDURE_COMPLETED
                && currentStatus != TheatreOccupancyStatus.IN_RECOVERY) {
            JsfUtil.addErrorMessage("Patient must have completed the procedure before returning to ward.");
            return;
        }
        if (persisted.getFromPatientRoom() == null || persisted.getFromPatientRoom().getRoomFacilityCharge() == null) {
            JsfUtil.addErrorMessage("Cannot determine the ward room to return patient to.");
            return;
        }
        PatientTransferRequest returnReq = new PatientTransferRequest();
        returnReq.setAdmission(persisted.getAdmission());
        returnReq.setFromPatientRoom(persisted.getFromPatientRoom());
        returnReq.setToRoomFacilityCharge(persisted.getFromPatientRoom().getRoomFacilityCharge());
        returnReq.setTheatreTransferType(TheatreTransferType.RETURN_TO_WARD);
        returnReq.setSurgeryBill(persisted.getSurgeryBill());
        returnReq.setStatus(TransferRequestStatus.PENDING);
        returnReq.setNotes(notes);
        returnReq.setInitiatedAt(new Date());
        returnReq.setInitiatedBy(sessionController.getLoggedUser());
        returnReq.setCreatedAt(new Date());
        returnReq.setCreater(sessionController.getLoggedUser());
        patientTransferRequestFacade.createAndFlush(returnReq);
        auditTransfer(returnReq, "Return To Ward Initiated", null);

        Date returnedAt = persisted.getReturnedToWardAt() != null ? persisted.getReturnedToWardAt() : new Date();
        persisted.setTheatreOccupancyStatus(TheatreOccupancyStatus.RETURNED_TO_WARD);
        if (persisted.getReturnedToWardAt() == null) {
            persisted.setReturnedToWardAt(returnedAt);
        }
        if (persisted.getTheatreRoom() != null && !persisted.getTheatreRoom().isDischarged()) {
            PatientRoom theatreRoom = persisted.getTheatreRoom();
            theatreRoom.setDischarged(true);
            theatreRoom.setDischargedAt(returnedAt);
            theatreRoom.setDischargedBy(sessionController.getLoggedUser());
            patientRoomFacade.edit(theatreRoom);
        }
        patientTransferRequestFacade.edit(persisted);

        notes = null;
        loadPendingForTheatre();
        loadInTheatreRequests();
        JsfUtil.addSuccessMessage("Patient return to ward initiated.");
    }

    public void acceptReturnToWard(PatientTransferRequest returnReq) {
        if (returnReq == null || returnReq.getId() == null) {
            return;
        }
        PatientTransferRequest persisted = patientTransferRequestFacade.find(returnReq.getId());
        if (persisted == null || persisted.getStatus() != TransferRequestStatus.PENDING) {
            JsfUtil.addErrorMessage("This return request is no longer pending.");
            loadPendingReturnsForWard();
            return;
        }
        java.util.Map<String, Object> beforeReturnAccept = transferAuditMap(persisted);
        persisted.setStatus(TransferRequestStatus.ACCEPTED);
        persisted.setAcceptedAt(new Date());
        persisted.setAcceptedBy(sessionController.getLoggedUser());
        patientTransferRequestFacade.edit(persisted);
        auditTransfer(persisted, "Return To Ward Accepted", beforeReturnAccept);

        // Update the master SEND_TO_THEATRE record's returnedToWardAt if not already set
        PatientTransferRequest theatreReq = findActiveSendToTheatreRequestForReturn(persisted);
        if (theatreReq != null && theatreReq.getReturnedToWardAt() == null) {
            theatreReq.setReturnedToWardAt(new Date());
            theatreReq.setTheatreOccupancyStatus(TheatreOccupancyStatus.RETURNED_TO_WARD);
            patientTransferRequestFacade.edit(theatreReq);
        }

        loadPendingReturnsForWard();
        JsfUtil.addSuccessMessage("Patient accepted back from theatre.");
    }

    public void loadPendingForTheatre() {
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("department", sessionController.getDepartment());
        String jpql = (((("SELECT r FROM PatientTransferRequest r " + "WHERE r.status = :status ") + "AND r.theatreTransferType = :type ") + "AND r.toRoomFacilityCharge.department = :department ") + "AND r.retired = false ") + "ORDER BY r.initiatedAt";
        pendingTheatreRequests = patientTransferRequestFacade.findByJpql(jpql, params);
        if (pendingTheatreRequests == null) {
            pendingTheatreRequests = new ArrayList<>();
        }
    }

    public void loadInTheatreRequests() {
        HashMap<String, Object> params = new HashMap<>();
        params.put("accepted", TransferRequestStatus.ACCEPTED);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("department", sessionController.getDepartment());
        params.put("returned", TheatreOccupancyStatus.RETURNED_TO_WARD);
        String jpql = ((((("SELECT r FROM PatientTransferRequest r " + "WHERE r.status = :accepted ") + "AND r.theatreTransferType = :type ") + "AND r.toRoomFacilityCharge.department = :department ") + "AND (r.theatreOccupancyStatus IS NULL OR r.theatreOccupancyStatus <> :returned) ") + "AND r.retired = false ") + "ORDER BY r.acceptedAt";
        inTheatreRequests = patientTransferRequestFacade.findByJpql(jpql, params);
        if (inTheatreRequests == null) {
            inTheatreRequests = new ArrayList<>();
        }
    }

    public void loadPendingReturnsForWard() {
        HashMap<String, Object> params = new HashMap<>();
        params.put("status", TransferRequestStatus.PENDING);
        params.put("type", TheatreTransferType.RETURN_TO_WARD);
        params.put("department", sessionController.getDepartment());
        String jpql = (((("SELECT r FROM PatientTransferRequest r " + "WHERE r.status = :status ") + "AND r.theatreTransferType = :type ") + "AND r.toRoomFacilityCharge.department = :department ") + "AND r.retired = false ") + "ORDER BY r.initiatedAt";
        pendingReturnRequests = patientTransferRequestFacade.findByJpql(jpql, params);
        if (pendingReturnRequests == null) {
            pendingReturnRequests = new ArrayList<>();
        }
    }

    public PatientTransferRequest findActiveSendToTheatreRequest(Admission admission) {
        if (admission == null) {
            return null;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("returned", TheatreOccupancyStatus.RETURNED_TO_WARD);
        params.put("cancelled", TransferRequestStatus.CANCELLED);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.theatreTransferType = :type "
                + "AND r.status <> :cancelled "
                + "AND (r.theatreOccupancyStatus IS NULL OR r.theatreOccupancyStatus <> :returned) "
                + "AND r.retired = false "
                + "ORDER BY r.createdAt DESC";
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return (results != null && !results.isEmpty()) ? results.get(0) : null;
    }

    public PatientTransferRequest findActiveSendToTheatreRequest(Admission admission, Bill surgeryBill) {
        if (admission == null) {
            return null;
        }
        if (surgeryBill == null) {
            return findActiveSendToTheatreRequest(admission);
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("surgeryBill", surgeryBill);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("returned", TheatreOccupancyStatus.RETURNED_TO_WARD);
        params.put("cancelled", TransferRequestStatus.CANCELLED);
        // A generic admission-level transfer (no surgery selected) still means
        // this physical patient is already in transit/theatre, so it must
        // conflict with a surgery-specific send too - only a DIFFERENT
        // non-null surgery bill's active request is allowed to run
        // concurrently.
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND (r.surgeryBill = :surgeryBill OR r.surgeryBill IS NULL) "
                + "AND r.theatreTransferType = :type "
                + "AND r.status <> :cancelled "
                + "AND (r.theatreOccupancyStatus IS NULL OR r.theatreOccupancyStatus <> :returned) "
                + "AND r.retired = false "
                + "ORDER BY r.createdAt DESC";
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return (results != null && !results.isEmpty()) ? results.get(0) : null;
    }

    private boolean hasPendingReturnRequest(Admission admission, Bill surgeryBill) {
        if (admission == null) {
            return false;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("type", TheatreTransferType.RETURN_TO_WARD);
        params.put("pending", TransferRequestStatus.PENDING);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.theatreTransferType = :type "
                + "AND r.status = :pending "
                + "AND r.retired = false ";
        if (surgeryBill != null) {
            jpql += "AND (r.surgeryBill = :surgeryBill OR r.surgeryBill IS NULL) ";
            params.put("surgeryBill", surgeryBill);
        }
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return results != null && !results.isEmpty();
    }

    private PatientTransferRequest findActiveSendToTheatreRequestForReturn(PatientTransferRequest returnReq) {
        if (returnReq == null || returnReq.getAdmission() == null) {
            return null;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", returnReq.getAdmission());
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        params.put("accepted", TransferRequestStatus.ACCEPTED);
        // Scope by surgery bill, matching returnReq's own surgeryBill (copied
        // from the SEND_TO_THEATRE request in returnToWard()) - otherwise,
        // with several surgeries' SEND_TO_THEATRE/RETURN_TO_WARD pairs active
        // concurrently on one admission, "most recent accepted" could grab a
        // DIFFERENT surgery's still-in-progress theatre request and wrongly
        // mark it RETURNED_TO_WARD.
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.theatreTransferType = :type "
                + "AND r.status = :accepted "
                + "AND r.retired = false ";
        Bill surgeryBill = returnReq.getSurgeryBill();
        if (surgeryBill != null) {
            jpql += "AND r.surgeryBill = :surgeryBill ";
            params.put("surgeryBill", surgeryBill);
        } else {
            jpql += "AND r.surgeryBill IS NULL ";
        }
        jpql += "ORDER BY r.createdAt DESC";
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return (results != null && !results.isEmpty()) ? results.get(0) : null;
    }

    private List<Bill> loadSurgeryBillsForAdmission(Admission admission) {
        if (admission == null) {
            return new ArrayList<>();
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("billType", BillType.SurgeryBill);
        String jpql = "SELECT b FROM Bill b "
                + "WHERE b.patientEncounter = :admission "
                + "AND b.billType = :billType "
                + "AND b.cancelled = false "
                + "AND b.retired = false "
                + "ORDER BY b.createdAt";
        List<Bill> result = billFacade.findByJpql(jpql, params);
        return result != null ? result : new ArrayList<>();
    }

    public String navigateToTheatreStatusForRequest(PatientTransferRequest selected) {
        PatientTransferRequest req = (selected == null || selected.getId() == null)
                ? null : patientTransferRequestFacade.find(selected.getId());
        if (req == null || req.getTheatreTransferType() != TheatreTransferType.SEND_TO_THEATRE
                || req.getAdmission() == null) {
            JsfUtil.addErrorMessage("Theatre transfer request not found.");
            return "";
        }
        current = req.getAdmission();
        currentTheatreRequest = req;
        currentTheatreReturnRequest = findPendingReturnRequestForAdmission(req.getAdmission());
        return "/inward/inward_theatre_status?faces-redirect=true";
    }

    public String navigateToTheatreStatus(Admission admission) {
        if (admission == null) {
            JsfUtil.addErrorMessage("No patient selected.");
            return "";
        }
        current = admission;
        loadTheatreStatusForAdmission(admission);
        return "/inward/inward_theatre_status?faces-redirect=true";
    }

    private void loadTheatreStatusForAdmission(Admission admission) {
        if (admission == null) {
            currentTheatreRequest = null;
            currentTheatreReturnRequest = null;
            return;
        }
        currentTheatreRequest = findActiveSendToTheatreRequest(admission);
        currentTheatreReturnRequest = findPendingReturnRequestForAdmission(admission);
    }

    public PatientTransferRequest findPendingReturnRequestForAdmission(Admission admission) {
        if (admission == null) {
            return null;
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("type", TheatreTransferType.RETURN_TO_WARD);
        params.put("status", TransferRequestStatus.PENDING);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.theatreTransferType = :type "
                + "AND r.status = :status "
                + "AND r.retired = false "
                + "ORDER BY r.createdAt DESC";
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params, 1);
        return (results != null && !results.isEmpty()) ? results.get(0) : null;
    }

    public boolean hasPendingTheatreReturnForAdmission(Admission admission) {
        return findPendingReturnRequestForAdmission(admission) != null;
    }

    public List<PatientTransferRequest> pendingAcceptancesForAdmission(Admission admission) {
        if (admission == null || admission.getId() == null) {
            return new ArrayList<>();
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", admission);
        params.put("status", TransferRequestStatus.PENDING);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.status = :status "
                + "AND r.retired = false "
                + "ORDER BY r.initiatedAt";
        List<PatientTransferRequest> results = patientTransferRequestFacade.findByJpql(jpql, params);
        return results != null ? results : new ArrayList<>();
    }

    public String pendingAcceptanceKind(PatientTransferRequest req) {
        if (req == null) {
            return "";
        }
        if (req.getTheatreTransferType() == TheatreTransferType.SEND_TO_THEATRE) {
            return "SEND_TO_THEATRE";
        }
        if (req.getTheatreTransferType() == TheatreTransferType.RETURN_TO_WARD) {
            return "RETURN_TO_WARD";
        }
        return req.getFromPatientRoom() == null ? "ADMISSION" : "ROOM_TRANSFER";
    }

    public String pendingAcceptanceLabel(PatientTransferRequest req) {
        switch (pendingAcceptanceKind(req)) {
            case "SEND_TO_THEATRE":
                return "Sent to theatre";
            case "RETURN_TO_WARD":
                return "Returning from theatre";
            case "ADMISSION":
                return "New admission";
            case "ROOM_TRANSFER":
                return "Room transfer";
            default:
                return "";
        }
    }

    public boolean isPendingAcceptanceForLoggedDepartment(PatientTransferRequest req) {
        Department userDept = sessionController.getDepartment();
        if ((userDept == null) && (sessionController.getLoggedUser() != null)) {
            userDept = sessionController.getLoggedUser().getDepartment();
        }
        Department targetDept = pendingAcceptanceDepartment(req);
        return ((((userDept != null) && (userDept.getId() != null)) && (targetDept != null)) && (targetDept.getId() != null)) && userDept.getId().equals(targetDept.getId());
    }

    public Department pendingAcceptanceDepartment(PatientTransferRequest req) {
        if ((req == null) || (req.getToRoomFacilityCharge() == null)) {
            return null;
        }
        return req.getToRoomFacilityCharge().getDepartment();
    }

    public void acceptInTheatreForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        acceptInTheatre(req);
        loadTheatreStatusForAdmission(admission);
    }

    public void markInTheatreForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        markInTheatre(req);
        loadTheatreStatusForAdmission(admission);
    }

    public void markProcedureCompletedForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        markProcedureCompleted(req);
        loadTheatreStatusForAdmission(admission);
    }

    public void returnToWardForAdmission(PatientTransferRequest req) {
        Admission admission = req != null ? req.getAdmission() : current;
        returnToWard(req);
        loadTheatreStatusForAdmission(admission);
    }

    public void acceptReturnToWardForAdmission(Admission admission) {
        PatientTransferRequest req = findPendingReturnRequestForAdmission(admission);
        if (req == null) {
            JsfUtil.addErrorMessage("No pending theatre return found for this patient.");
            return;
        }
        acceptReturnToWardForRequest(req);
    }

    public void acceptReturnToWardForRequest(PatientTransferRequest selected) {
        PatientTransferRequest req = (selected == null || selected.getId() == null)
                ? null : patientTransferRequestFacade.find(selected.getId());
        if (req == null || req.getTheatreTransferType() != TheatreTransferType.RETURN_TO_WARD
                || req.getStatus() != TransferRequestStatus.PENDING) {
            JsfUtil.addErrorMessage("This theatre return is no longer pending.");
            return;
        }
        Admission admission = req.getAdmission();
        // Same target-department constraint as loadPendingReturnsForWard() —
        // without it, a user with WardAcceptTheatreReturn could accept a
        // return bound for a different ward's department (CodeRabbit #23175).
        // Falls back to the logged-in WebUser's own department for sessions
        // established via loginForRequests(), which set loggedUser but never
        // call sessionController.setDepartment() — getDepartment() itself must
        // stay non-populating so it doesn't skip the interactive department
        // selection screen for ordinary logins.
        Department userDepartment = sessionController.getDepartment();
        if (userDepartment == null && sessionController.getLoggedUser() != null) {
            userDepartment = sessionController.getLoggedUser().getDepartment();
        }
        Department targetDepartment = req.getToRoomFacilityCharge() != null
                ? req.getToRoomFacilityCharge().getDepartment() : null;
        if (userDepartment == null || userDepartment.getId() == null
                || targetDepartment == null || targetDepartment.getId() == null
                || !userDepartment.getId().equals(targetDepartment.getId())) {
            JsfUtil.addErrorMessage("This theatre return belongs to a different ward.");
            return;
        }
        acceptReturnToWard(req);
        loadTheatreStatusForAdmission(admission);
    }

    public PatientTransferRequest getCurrentTheatreRequest() {
        return currentTheatreRequest;
    }

    public PatientTransferRequest getCurrentTheatreReturnRequest() {
        return currentTheatreReturnRequest;
    }

    public List<Bill> getSurgeryBillsForCurrentAdmission() {
        if (surgeryBillsForCurrentAdmission == null) {
            surgeryBillsForCurrentAdmission = new ArrayList<>();
        }
        return surgeryBillsForCurrentAdmission;
    }

    public List<RoomFacilityCharge> getTheatreRoomsForCurrentInstitution() {
        if (theatreRoomsForCurrentInstitution == null) {
            theatreRoomsForCurrentInstitution = new ArrayList<>();
        }
        return theatreRoomsForCurrentInstitution;
    }

    public Bill getSelectedSurgeryBill() {
        return selectedSurgeryBill;
    }

    public void setSelectedSurgeryBill(Bill selectedSurgeryBill) {
        this.selectedSurgeryBill = selectedSurgeryBill;
    }

    public List<PatientTransferRequest> getPendingTheatreRequests() {
        if (pendingTheatreRequests == null) {
            pendingTheatreRequests = new ArrayList<>();
        }
        return pendingTheatreRequests;
    }

    public List<PatientTransferRequest> getPendingReturnRequests() {
        if (pendingReturnRequests == null) {
            pendingReturnRequests = new ArrayList<>();
        }
        return pendingReturnRequests;
    }

    public List<PatientTransferRequest> getInTheatreRequests() {
        if (inTheatreRequests == null) {
            inTheatreRequests = new ArrayList<>();
        }
        return inTheatreRequests;
    }

    public String theatreStepBg(TheatreOccupancyStatus status, int visualStep) {
        if (status == null) {
            return "#dee2e6";
        }
        int s = status.getStepNumber();
        int needed = theatreVisualToEnumStep(visualStep);
        if (needed == 0) {
            return "#dee2e6";
        }
        if (s > needed) {
            return "#198754";
        }
        if (s == needed) {
            return "#fd7e14";
        }
        return "#dee2e6";
    }

    public String theatreStepColor(TheatreOccupancyStatus status, int visualStep) {
        if (status == null) {
            return "#9ca3af";
        }
        int s = status.getStepNumber();
        int needed = theatreVisualToEnumStep(visualStep);
        return (needed > 0 && s >= needed) ? "#fff" : "#9ca3af";
    }

    public String theatreLineBg(TheatreOccupancyStatus status, int afterVisualStep) {
        if (status == null) {
            return "#dee2e6";
        }
        int s = status.getStepNumber();
        int needed = theatreVisualToEnumStep(afterVisualStep);
        return (needed > 0 && s > needed) ? "#198754" : "#dee2e6";
    }

    private int theatreVisualToEnumStep(int visualStep) {
        switch (visualStep) {
            case 1: return 2; // SENT_TO_THEATRE
            case 2: return 3; // RECEIVED_IN_THEATRE
            case 3: return 4; // IN_THEATRE
            case 4: return 5; // PROCEDURE_COMPLETED
            case 5: return 7; // RETURNED_TO_WARD
            default: return 0;
        }
    }

    public String formatOtDuration(PatientTransferRequest req) {
        if (req == null || req.getProcedureStartAt() == null) {
            return "—";
        }
        java.util.Date end = req.getProcedureEndAt() != null ? req.getProcedureEndAt() : new java.util.Date();
        long totalMinutes = (end.getTime() - req.getProcedureStartAt().getTime()) / 60_000L;
        if (totalMinutes < 0) {
            totalMinutes = 0;
        }
        return String.format("%dh %02dm", totalMinutes / 60, totalMinutes % 60);
    }
}
