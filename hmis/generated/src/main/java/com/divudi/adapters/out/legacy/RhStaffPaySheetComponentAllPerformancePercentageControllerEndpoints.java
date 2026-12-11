package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffPaySheetComponentAllPerformancePercentageController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffPaySheetComponentAllPerformancePercentageControllerEndpoints {

    private final ObjectProvider<StaffPaySheetComponentAllPerformancePercentageController> staffPaySheetComponentAllPerformancePercentageControllerProvider;

    public RhStaffPaySheetComponentAllPerformancePercentageControllerEndpoints(ObjectProvider<StaffPaySheetComponentAllPerformancePercentageController> staffPaySheetComponentAllPerformancePercentageControllerProvider) {
        this.staffPaySheetComponentAllPerformancePercentageControllerProvider = staffPaySheetComponentAllPerformancePercentageControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllPerformancePercentageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllPerformancePercentageController/toDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallperformancepercentagecontrollerTodate() {
        StaffPaySheetComponentAllPerformancePercentageController bean = staffPaySheetComponentAllPerformancePercentageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllPerformancePercentageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllPerformancePercentageController/fromDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallperformancepercentagecontrollerFromdate() {
        StaffPaySheetComponentAllPerformancePercentageController bean = staffPaySheetComponentAllPerformancePercentageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/staffPaySheetComponentAllPerformancePercentageController/paysheetComponent -> com.divudi.bean.hr.StaffPaySheetComponentAllPerformancePercentageController.getPaysheetComponent)
    @GetMapping("/api/staffPaySheetComponentAllPerformancePercentageController/paysheetComponent")
    public ResponseEntity<?> apiStaffpaysheetcomponentallperformancepercentagecontrollerPaysheetcomponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/staffPaySheetComponentAllPerformancePercentageController/paysheetComponent (served_getter_body_stubbed)");
    }
}
