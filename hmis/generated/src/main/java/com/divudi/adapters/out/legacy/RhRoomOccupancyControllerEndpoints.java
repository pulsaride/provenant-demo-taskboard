package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomOccupancyController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomOccupancyControllerEndpoints {

    private final ObjectProvider<RoomOccupancyController> roomOccupancyControllerProvider;

    public RhRoomOccupancyControllerEndpoints(ObjectProvider<RoomOccupancyController> roomOccupancyControllerProvider) {
        this.roomOccupancyControllerProvider = roomOccupancyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomOccupancyController/createPatientRoom")
    public ResponseEntity<Void> apiRoomoccupancycontrollerCreatepatientroom() {
        RoomOccupancyController bean = roomOccupancyControllerProvider.getObject();
        bean.createPatientRoom();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomOccupancyController/createPatientRoomVacant")
    public ResponseEntity<Void> apiRoomoccupancycontrollerCreatepatientroomvacant() {
        RoomOccupancyController bean = roomOccupancyControllerProvider.getObject();
        bean.createPatientRoomVacant();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomOccupancyController/createPatientRoomAll")
    public ResponseEntity<Void> apiRoomoccupancycontrollerCreatepatientroomall() {
        RoomOccupancyController bean = roomOccupancyControllerProvider.getObject();
        bean.createPatientRoomAll();
        return ResponseEntity.noContent().build();
    }
}
