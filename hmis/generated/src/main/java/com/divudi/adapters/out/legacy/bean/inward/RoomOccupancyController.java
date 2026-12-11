package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacilityChargeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class RoomOccupancyController implements Serializable {

    public RoomOccupancyController() {
    }

    @Inject
    NotificationController notificationController;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    RoomFacade roomFacade;

    @Autowired
    @Lazy
    RoomFacilityChargeFacade roomFacilityChargeFacade;

    private List<PatientRoom> patientRooms;

    List<RoomFacilityCharge> roomFacilityCharges;

    @Inject
    SessionController sessionController;

    public RoomFacade getRoomFacade() {
        return roomFacade;
    }

    public void setRoomFacade(RoomFacade roomFacade) {
        this.roomFacade = roomFacade;
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    public void setPatientRoomFacade(PatientRoomFacade patientRoomFacade) {
        this.patientRoomFacade = patientRoomFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public void update(PatientRoom patientRoom) {
        patientRoom.setDischargedBy(getSessionController().getLoggedUser());
        getPatientRoomFacade().edit(patientRoom);
        createPatientRoom();
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void dischargeFromRoom(PatientRoom patientRoom) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargeFromRoom — see lower::lir's module docs");
    }

    public void dischargeCancelFromRoom(PatientRoom patientRoom) {
        if (patientRoom == null) {
            JsfUtil.addErrorMessage("No room");
            return;
        }
        if (!patientRoom.isDischarged()) {
            JsfUtil.addErrorMessage("Already Discharged");
            return;
        }
        patientRoom.setDischarged(false);
        patientRoom.setDischargedAt(null);
        patientRoom.setDischargedBy(null);
        getPatientRoomFacade().edit(patientRoom);
        createPatientRoom();
    }

    public void createPatientRoom() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql = ((("SELECT pr FROM PatientRoom pr " + " where pr.retired=false ") + " and pr.patientEncounter.admissionType.roomChargesAllowed=true ") + " and pr.discharged=false ") + " order by pr.roomFacilityCharge.name";
        patientRooms = getPatientRoomFacade().findByJpql(sql);
    }

    public void createPatientRoomVacant() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql = (((((((("SELECT rf FROM RoomFacilityCharge rf " + " where rf.retired=false ") + " and rf.room.filled!=true") + " and rf.room.retired=false") + " and rf.room.id NOT IN (") + " SELECT pr.roomFacilityCharge.room.id") + " FROM PatientRoom pr") + " WHERE pr.retired=false") + " AND pr.discharged=false)") + " order by rf.name";
        roomFacilityCharges = getRoomFacilityChargeFacade().findByJpql(sql);
    }

    public void createPatientRoomAll() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql = (("SELECT pr FROM PatientRoom pr " + " where pr.retired=false ") + " and pr.discharged=false ") + " order by pr.roomFacilityCharge.name";
        patientRooms = getPatientRoomFacade().findByJpql(sql);
    }

    public List<PatientRoom> getPatientRooms() {
        return patientRooms;
    }

    public void setPatientRooms(List<PatientRoom> patientRooms) {
        this.patientRooms = patientRooms;
    }

    public RoomFacilityChargeFacade getRoomFacilityChargeFacade() {
        return roomFacilityChargeFacade;
    }

    public void setRoomFacilityChargeFacade(RoomFacilityChargeFacade roomFacilityChargeFacade) {
        this.roomFacilityChargeFacade = roomFacilityChargeFacade;
    }

    public List<RoomFacilityCharge> getRoomFacilityCharges() {
        return roomFacilityCharges;
    }

    public double getDailyEquivalentRoomCharge(RoomFacilityCharge charge) {
        if (((charge == null) || (charge.getTimedItemFee() == null)) || (charge.getRoomCharge() == null)) {
            return 0.0;
        }
        if (charge.getTimedItemFee().isOneTime()) {
            return charge.getRoomCharge();
        }
        double blockHours = charge.getTimedItemFee().getDurationInHours();
        if (blockHours <= 0) {
            return 0.0;
        }
        return charge.getRoomCharge() * (24.0 / blockHours);
    }

    public void setRoomFacilityCharges(List<RoomFacilityCharge> roomFacilityCharges) {
        this.roomFacilityCharges = roomFacilityCharges;
    }
}
