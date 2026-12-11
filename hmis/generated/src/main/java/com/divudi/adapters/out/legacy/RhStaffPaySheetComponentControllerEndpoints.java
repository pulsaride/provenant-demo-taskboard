package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffPaySheetComponentController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffPaySheetComponentControllerEndpoints {

    private final ObjectProvider<StaffPaySheetComponentController> staffPaySheetComponentControllerProvider;

    public RhStaffPaySheetComponentControllerEndpoints(ObjectProvider<StaffPaySheetComponentController> staffPaySheetComponentControllerProvider) {
        this.staffPaySheetComponentControllerProvider = staffPaySheetComponentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffPaySheetComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaySheetComponentController/fromDate")
    public ResponseEntity<Date> apiStaffpaysheetcomponentcontrollerFromdate() {
        StaffPaySheetComponentController bean = staffPaySheetComponentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
