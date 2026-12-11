package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffPaySheetComponentAllPerformanceAllowanceController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffPaySheetComponentAllPerformanceAllowanceControllerEndpoints {

    private final ObjectProvider<StaffPaySheetComponentAllPerformanceAllowanceController> staffPaySheetComponentAllPerformanceAllowanceControllerProvider;

    public RhStaffPaySheetComponentAllPerformanceAllowanceControllerEndpoints(ObjectProvider<StaffPaySheetComponentAllPerformanceAllowanceController> staffPaySheetComponentAllPerformanceAllowanceControllerProvider) {
        this.staffPaySheetComponentAllPerformanceAllowanceControllerProvider = staffPaySheetComponentAllPerformanceAllowanceControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllPerformanceAllowanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllPerformanceAllowanceController/toDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallperformanceallowancecontrollerTodate() {
        StaffPaySheetComponentAllPerformanceAllowanceController bean = staffPaySheetComponentAllPerformanceAllowanceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllPerformanceAllowanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllPerformanceAllowanceController/fromDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallperformanceallowancecontrollerFromdate() {
        StaffPaySheetComponentAllPerformanceAllowanceController bean = staffPaySheetComponentAllPerformanceAllowanceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/staffPaySheetComponentAllPerformanceAllowanceController/paysheetComponent -> com.divudi.bean.hr.StaffPaySheetComponentAllPerformanceAllowanceController.getPaysheetComponent)
    @GetMapping("/api/staffPaySheetComponentAllPerformanceAllowanceController/paysheetComponent")
    public ResponseEntity<?> apiStaffpaysheetcomponentallperformanceallowancecontrollerPaysheetcomponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/staffPaySheetComponentAllPerformanceAllowanceController/paysheetComponent (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllPerformanceAllowanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllPerformanceAllowanceController/staffPaySheetComponentValue")
    public ResponseEntity<Double> apiStaffpaysheetcomponentallperformanceallowancecontrollerStaffpaysheetcomponentvalue() {
        StaffPaySheetComponentAllPerformanceAllowanceController bean = staffPaySheetComponentAllPerformanceAllowanceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffPaySheetComponentValue());
    }
}
