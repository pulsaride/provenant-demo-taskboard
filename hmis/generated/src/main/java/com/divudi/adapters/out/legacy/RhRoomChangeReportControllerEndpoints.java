package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomChangeReportController;
import com.divudi.core.data.dto.RoomChangeReportDto;
import com.divudi.domain.core.data.inward.TransferRequestStatus;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomChangeReportControllerEndpoints {

    private final ObjectProvider<RoomChangeReportController> roomChangeReportControllerProvider;

    public RhRoomChangeReportControllerEndpoints(ObjectProvider<RoomChangeReportController> roomChangeReportControllerProvider) {
        this.roomChangeReportControllerProvider = roomChangeReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:property_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/roomChangeReportController/roomChangeReportDtoList")
    public ResponseEntity<List<RoomChangeReportControllerRoomChangeReportDtoListView>> apiRoomchangereportcontrollerRoomchangereportdtolist() {
        RoomChangeReportController bean = roomChangeReportControllerProvider.getObject();
        List<RoomChangeReportDto> legacyItems = bean.getRoomChangeReportDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRoomChangeReportControllerRoomChangeReportDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RoomChangeReportControllerRoomChangeReportDtoListView(String acceptedAt, String acceptedByName, String bhtNo, String dateOfAdmission, String fromBedType, String fromDepartment, String fromHospital, String fromPrimaryConsultant, String fromWardRoomName, String notes, Integer patientAge, String patientName, String patientPhn, String patientSex, TransferRequestStatus status, String toBedType, String toDepartment, String toHospital, String toPrimaryConsultant, String toWardRoomName, Long transferRequestId) {}

    private static RoomChangeReportControllerRoomChangeReportDtoListView toRoomChangeReportControllerRoomChangeReportDtoListView(RoomChangeReportDto source) {
        return source == null ? null : new RoomChangeReportControllerRoomChangeReportDtoListView(source.getAcceptedAt() == null ? "" : String.valueOf(source.getAcceptedAt()), source.getAcceptedByName(), source.getBhtNo(), source.getDateOfAdmission() == null ? "" : String.valueOf(source.getDateOfAdmission()), source.getFromBedType(), source.getFromDepartment(), source.getFromHospital(), source.getFromPrimaryConsultant(), source.getFromWardRoomName(), source.getNotes(), source.getPatientAge(), source.getPatientName(), source.getPatientPhn(), source.getPatientSex(), source.getStatus(), source.getToBedType(), source.getToDepartment(), source.getToHospital(), source.getToPrimaryConsultant(), source.getToWardRoomName(), source.getTransferRequestId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomChangeReportController/fromDate")
    public ResponseEntity<Date> apiRoomchangereportcontrollerFromdate() {
        RoomChangeReportController bean = roomChangeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomChangeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomChangeReportController/toDate")
    public ResponseEntity<Date> apiRoomchangereportcontrollerTodate() {
        RoomChangeReportController bean = roomChangeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
