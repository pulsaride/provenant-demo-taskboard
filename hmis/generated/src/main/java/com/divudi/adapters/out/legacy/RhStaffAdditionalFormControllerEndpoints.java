package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffAdditionalFormController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffAdditionalFormControllerEndpoints {

    private final ObjectProvider<StaffAdditionalFormController> staffAdditionalFormControllerProvider;

    public RhStaffAdditionalFormControllerEndpoints(ObjectProvider<StaffAdditionalFormController> staffAdditionalFormControllerProvider) {
        this.staffAdditionalFormControllerProvider = staffAdditionalFormControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffAdditionalFormController/navigateToExtraTime")
    public ResponseEntity<Void> apiStaffadditionalformcontrollerNavigatetoextratime() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        bean.navigateToExtraTime();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffAdditionalFormController/navigateToExtraShift")
    public ResponseEntity<Void> apiStaffadditionalformcontrollerNavigatetoextrashift() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        bean.navigateToExtraShift();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAdditionalFormController/toDate")
    public ResponseEntity<Date> apiStaffadditionalformcontrollerTodate() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAdditionalFormController/date")
    public ResponseEntity<Date> apiStaffadditionalformcontrollerDate() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAdditionalFormController/fromDate")
    public ResponseEntity<Date> apiStaffadditionalformcontrollerFromdate() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAdditionalFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffAdditionalFormController/navigateToExtraShiftDayOff")
    public ResponseEntity<Void> apiStaffadditionalformcontrollerNavigatetoextrashiftdayoff() {
        StaffAdditionalFormController bean = staffAdditionalFormControllerProvider.getObject();
        bean.navigateToExtraShiftDayOff();
        return ResponseEntity.noContent().build();
    }
}
