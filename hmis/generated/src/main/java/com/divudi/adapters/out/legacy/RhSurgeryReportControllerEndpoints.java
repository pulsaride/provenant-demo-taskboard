package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.SurgeryReportController;
import com.divudi.core.data.Title;
import com.divudi.core.data.dto.SurgeryReportDTO;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSurgeryReportControllerEndpoints {

    private final ObjectProvider<SurgeryReportController> surgeryReportControllerProvider;

    public RhSurgeryReportControllerEndpoints(ObjectProvider<SurgeryReportController> surgeryReportControllerProvider) {
        this.surgeryReportControllerProvider = surgeryReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/toYearDate")
    public ResponseEntity<Date> apiSurgeryreportcontrollerToyeardate() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToYearDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/fromYearDate")
    public ResponseEntity<Date> apiSurgeryreportcontrollerFromyeardate() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromYearDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomLineChartImage")
    public ResponseEntity<String> apiSurgeryreportcontrollerOtroomlinechartimage() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomLineChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/fromDate")
    public ResponseEntity<Date> apiSurgeryreportcontrollerFromdate() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomGrandTotal")
    public ResponseEntity<Long> apiSurgeryreportcontrollerOtroomgrandtotal() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/toDate")
    public ResponseEntity<Date> apiSurgeryreportcontrollerTodate() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomChartType")
    public ResponseEntity<String> apiSurgeryreportcontrollerOtroomcharttype() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomChartType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomBarChartModel")
    public ResponseEntity<String> apiSurgeryreportcontrollerOtroombarchartmodel() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomBarChartImage")
    public ResponseEntity<String> apiSurgeryreportcontrollerOtroombarchartimage() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomBarChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/reportList")
    public ResponseEntity<List<SurgeryReportControllerReportListView>> apiSurgeryreportcontrollerReportlist() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        List<SurgeryReportDTO> legacyItems = bean.getReportList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSurgeryReportControllerReportListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SurgeryReportControllerReportListView(String admissionDate, String consultantName, String mrn, String otRoomName, String otStatus, String patientName, String procedureName, String surgeonName, Title title, String wardName) {}

    private static SurgeryReportControllerReportListView toSurgeryReportControllerReportListView(SurgeryReportDTO source) {
        return source == null ? null : new SurgeryReportControllerReportListView(source.getAdmissionDate() == null ? "" : String.valueOf(source.getAdmissionDate()), source.getConsultantName(), source.getMrn(), source.getOtRoomName(), source.getOtStatus(), source.getPatientName(), source.getProcedureName(), source.getSurgeonName(), source.getTitle(), source.getWardName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryReportController/otRoomLineChartModel")
    public ResponseEntity<String> apiSurgeryreportcontrollerOtroomlinechartmodel() {
        SurgeryReportController bean = surgeryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtRoomLineChartModel());
    }
}
