package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardCombinedPaymentReportController;
import com.divudi.adapters.out.legacy.core.data.dto.InwardCombinedPaymentGroupDto;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardCombinedPaymentReportControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InwardCombinedPaymentReportController> inwardCombinedPaymentReportControllerProvider;

    public RhInwardCombinedPaymentReportControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InwardCombinedPaymentReportController> inwardCombinedPaymentReportControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.inwardCombinedPaymentReportControllerProvider = inwardCombinedPaymentReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardCombinedPaymentReportController/generateReport")
    public ResponseEntity<Void> apiInwardcombinedpaymentreportcontrollerGeneratereport(@RequestBody InwardCombinedPaymentReportControllerGenerateReportRequest body) {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = departmentControllerBean.getDepartmentsOfInstitutionAndSite();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.setViewMode(body.viewMode());
        bean.generateReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardCombinedPaymentReportControllerGenerateReportRequest(String department, String fromDate, String toDate, String viewMode) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/totalCashIn")
    public ResponseEntity<Double> apiInwardcombinedpaymentreportcontrollerTotalcashin() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashIn());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/toDate")
    public ResponseEntity<Date> apiInwardcombinedpaymentreportcontrollerTodate() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/cancelledCount")
    public ResponseEntity<Integer> apiInwardcombinedpaymentreportcontrollerCancelledcount() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledCount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/totalCancelled")
    public ResponseEntity<Double> apiInwardcombinedpaymentreportcontrollerTotalcancelled() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCancelled());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/totalCashOut")
    public ResponseEntity<Double> apiInwardcombinedpaymentreportcontrollerTotalcashout() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashOut());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/viewMode")
    public ResponseEntity<String> apiInwardcombinedpaymentreportcontrollerViewmode() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getViewMode());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/grandTotal")
    public ResponseEntity<Double> apiInwardcombinedpaymentreportcontrollerGrandtotal() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/groups")
    public ResponseEntity<List<InwardCombinedPaymentReportControllerGroupsView>> apiInwardcombinedpaymentreportcontrollerGroups() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        List<InwardCombinedPaymentGroupDto> legacyItems = bean.getGroups();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardCombinedPaymentReportControllerGroupsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardCombinedPaymentReportControllerGroupsView(double cancelled, double cashIn, double cashOut, int count, String groupLabel, double total) {}

    private static InwardCombinedPaymentReportControllerGroupsView toInwardCombinedPaymentReportControllerGroupsView(InwardCombinedPaymentGroupDto source) {
        return source == null ? null : new InwardCombinedPaymentReportControllerGroupsView(source.getCancelled(), source.getCashIn(), source.getCashOut(), source.getCount(), source.getGroupLabel(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardCombinedPaymentReportController/makeNull")
    public ResponseEntity<Void> apiInwardcombinedpaymentreportcontrollerMakenull() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardCombinedPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardCombinedPaymentReportController/fromDate")
    public ResponseEntity<Date> apiInwardcombinedpaymentreportcontrollerFromdate() {
        InwardCombinedPaymentReportController bean = inwardCombinedPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
