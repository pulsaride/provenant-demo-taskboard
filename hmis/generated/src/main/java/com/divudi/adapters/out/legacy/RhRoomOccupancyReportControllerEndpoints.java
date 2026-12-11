package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomOccupancyReportController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomOccupancyReportControllerEndpoints {

    private final ObjectProvider<RoomOccupancyReportController> roomOccupancyReportControllerProvider;

    public RhRoomOccupancyReportControllerEndpoints(ObjectProvider<RoomOccupancyReportController> roomOccupancyReportControllerProvider) {
        this.roomOccupancyReportControllerProvider = roomOccupancyReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomOccupancyReportController/fromDate")
    public ResponseEntity<Date> apiRoomoccupancyreportcontrollerFromdate() {
        RoomOccupancyReportController bean = roomOccupancyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomOccupancyReportController/reportType")
    public ResponseEntity<String> apiRoomoccupancyreportcontrollerReporttype() {
        RoomOccupancyReportController bean = roomOccupancyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomOccupancyReportController/appliedFiltersSummary")
    public ResponseEntity<String> apiRoomoccupancyreportcontrollerAppliedfilterssummary() {
        RoomOccupancyReportController bean = roomOccupancyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppliedFiltersSummary());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomOccupancyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomOccupancyReportController/toDate")
    public ResponseEntity<Date> apiRoomoccupancyreportcontrollerTodate() {
        RoomOccupancyReportController bean = roomOccupancyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
