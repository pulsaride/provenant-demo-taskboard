package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomChangeController;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomChangeControllerEndpoints {

    private final ObjectProvider<RoomChangeController> roomChangeControllerProvider;

    public RhRoomChangeControllerEndpoints(ObjectProvider<RoomChangeController> roomChangeControllerProvider) {
        this.roomChangeControllerProvider = roomChangeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomChangeController/changeAt")
    public ResponseEntity<Date> apiRoomchangecontrollerChangeat() {
        RoomChangeController bean = roomChangeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChangeAt());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/roomChangeController/navigateToAdmitRoomFromMenu")
    public ResponseEntity<Void> apiRoomchangecontrollerNavigatetoadmitroomfrommenu() {
        RoomChangeController bean = roomChangeControllerProvider.getObject();
        bean.navigateToAdmitRoomFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomChangeController/recreate")
    public ResponseEntity<Void> apiRoomchangecontrollerRecreate() {
        RoomChangeController bean = roomChangeControllerProvider.getObject();
        bean.recreate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomChangeController/currentPatientRoom")
    public ResponseEntity<RoomChangeControllerCurrentPatientRoomView> apiRoomchangecontrollerCurrentpatientroom() {
        RoomChangeController bean = roomChangeControllerProvider.getObject();
        return ResponseEntity.ok(toRoomChangeControllerCurrentPatientRoomView(bean.getCurrentPatientRoom()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RoomChangeControllerCurrentPatientRoomView(String admittedAt, RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView roomFacilityCharge) {}

    private static RoomChangeControllerCurrentPatientRoomView toRoomChangeControllerCurrentPatientRoomView(PatientRoom source) {
        return source == null ? null : new RoomChangeControllerCurrentPatientRoomView(source.getAdmittedAt() == null ? "" : String.valueOf(source.getAdmittedAt()), source.getRoomFacilityCharge() == null ? null : toRoomChangeControllerCurrentPatientRoomRoomFacilityChargeView(source.getRoomFacilityCharge()));
    }

    public record RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView(String name) {}

    private static RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView toRoomChangeControllerCurrentPatientRoomRoomFacilityChargeView(RoomFacilityCharge source) {
        return source == null ? null : new RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView(source.getName());
    }
}
