package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffLeaveEntitleController;
import com.divudi.domain.core.data.hr.LeaveType;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffLeaveEntitleControllerEndpoints {

    private final ObjectProvider<StaffLeaveEntitleController> staffLeaveEntitleControllerProvider;

    public RhStaffLeaveEntitleControllerEndpoints(ObjectProvider<StaffLeaveEntitleController> staffLeaveEntitleControllerProvider) {
        this.staffLeaveEntitleControllerProvider = staffLeaveEntitleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveEntitleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveEntitleController/leaveEntitle")
    public ResponseEntity<Double> apiStaffleaveentitlecontrollerLeaveentitle() {
        StaffLeaveEntitleController bean = staffLeaveEntitleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveEntitleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveEntitleController/toDate")
    public ResponseEntity<Date> apiStaffleaveentitlecontrollerTodate() {
        StaffLeaveEntitleController bean = staffLeaveEntitleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveEntitleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveEntitleController/leaved")
    public ResponseEntity<Double> apiStaffleaveentitlecontrollerLeaved() {
        StaffLeaveEntitleController bean = staffLeaveEntitleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaved());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveEntitleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveEntitleController/leaveType")
    public ResponseEntity<LeaveType> apiStaffleaveentitlecontrollerLeavetype() {
        StaffLeaveEntitleController bean = staffLeaveEntitleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveType());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveEntitleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveEntitleController/fromDate")
    public ResponseEntity<Date> apiStaffleaveentitlecontrollerFromdate() {
        StaffLeaveEntitleController bean = staffLeaveEntitleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
