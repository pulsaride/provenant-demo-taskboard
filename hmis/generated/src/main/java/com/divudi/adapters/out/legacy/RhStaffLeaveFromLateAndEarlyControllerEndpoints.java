package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffLeaveFromLateAndEarlyController;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffLeaveFromLateAndEarlyControllerEndpoints {

    private final ObjectProvider<StaffLeaveFromLateAndEarlyController> staffLeaveFromLateAndEarlyControllerProvider;

    public RhStaffLeaveFromLateAndEarlyControllerEndpoints(ObjectProvider<StaffLeaveFromLateAndEarlyController> staffLeaveFromLateAndEarlyControllerProvider) {
        this.staffLeaveFromLateAndEarlyControllerProvider = staffLeaveFromLateAndEarlyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/leaveEntitle")
    public ResponseEntity<Double> apiStaffleavefromlateandearlycontrollerLeaveentitle() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/fromDate")
    public ResponseEntity<Date> apiStaffleavefromlateandearlycontrollerFromdate() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/toDate")
    public ResponseEntity<Date> apiStaffleavefromlateandearlycontrollerTodate() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/reportKeyWord")
    public ResponseEntity<StaffLeaveFromLateAndEarlyControllerReportKeyWordView> apiStaffleavefromlateandearlycontrollerReportkeyword() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(toStaffLeaveFromLateAndEarlyControllerReportKeyWordView(bean.getReportKeyWord()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StaffLeaveFromLateAndEarlyControllerReportKeyWordView(Double from, Double to) {}

    private static StaffLeaveFromLateAndEarlyControllerReportKeyWordView toStaffLeaveFromLateAndEarlyControllerReportKeyWordView(ReportKeyWord source) {
        return source == null ? null : new StaffLeaveFromLateAndEarlyControllerReportKeyWordView(source.getFrom(), source.getTo());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/leaveType")
    public ResponseEntity<LeaveType> apiStaffleavefromlateandearlycontrollerLeavetype() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveType());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveFromLateAndEarlyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveFromLateAndEarlyController/leaved")
    public ResponseEntity<Double> apiStaffleavefromlateandearlycontrollerLeaved() {
        StaffLeaveFromLateAndEarlyController bean = staffLeaveFromLateAndEarlyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaved());
    }
}
