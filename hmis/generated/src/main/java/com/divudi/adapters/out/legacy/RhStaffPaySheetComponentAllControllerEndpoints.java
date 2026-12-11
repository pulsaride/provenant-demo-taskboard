package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffPaySheetComponentAllController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffPaySheetComponentAllControllerEndpoints {

    private final ObjectProvider<StaffPaySheetComponentAllController> staffPaySheetComponentAllControllerProvider;

    public RhStaffPaySheetComponentAllControllerEndpoints(ObjectProvider<StaffPaySheetComponentAllController> staffPaySheetComponentAllControllerProvider) {
        this.staffPaySheetComponentAllControllerProvider = staffPaySheetComponentAllControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllController/staffPaySheetComponentValue")
    public ResponseEntity<Double> apiStaffpaysheetcomponentallcontrollerStaffpaysheetcomponentvalue() {
        StaffPaySheetComponentAllController bean = staffPaySheetComponentAllControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffPaySheetComponentValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllController/fromDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallcontrollerFromdate() {
        StaffPaySheetComponentAllController bean = staffPaySheetComponentAllControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentAllController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentAllController/toDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentallcontrollerTodate() {
        StaffPaySheetComponentAllController bean = staffPaySheetComponentAllControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
