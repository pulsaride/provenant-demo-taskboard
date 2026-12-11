package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ReportsController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhReportsControllerEndpoints {

    private final ObjectProvider<ReportsController> reportsControllerProvider;

    public RhReportsControllerEndpoints(ObjectProvider<ReportsController> reportsControllerProvider) {
        this.reportsControllerProvider = reportsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/withInactiveBooks")
    public ResponseEntity<Boolean> apiReportscontrollerWithinactivebooks() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithInactiveBooks());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/visitType")
    public ResponseEntity<String> apiReportscontrollerVisittype() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/withoutDateRange")
    public ResponseEntity<Boolean> apiReportscontrollerWithoutdaterange() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithoutDateRange());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/withProfessionalFee")
    public ResponseEntity<Boolean> apiReportscontrollerWithprofessionalfee() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/mrnNo")
    public ResponseEntity<String> apiReportscontrollerMrnno() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMrnNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/selectedDateType")
    public ResponseEntity<String> apiReportscontrollerSelecteddatetype() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedDateType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/nextIndex")
    public ResponseEntity<Integer> apiReportscontrollerNextindex() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNextIndex());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/payableByCompany")
    public ResponseEntity<Double> apiReportscontrollerPayablebycompany() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPayableByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/currentDate")
    public ResponseEntity<Date> apiReportscontrollerCurrentdate() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/discount")
    public ResponseEntity<Double> apiReportscontrollerDiscount() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/toDate")
    public ResponseEntity<Date> apiReportscontrollerTodate() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/gopAmount")
    public ResponseEntity<Double> apiReportscontrollerGopamount() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGopAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/payableByPatient")
    public ResponseEntity<Double> apiReportscontrollerPayablebypatient() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPayableByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/invoiceNumber")
    public ResponseEntity<String> apiReportscontrollerInvoicenumber() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/settlementStatus")
    public ResponseEntity<String> apiReportscontrollerSettlementstatus() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSettlementStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/reportType")
    public ResponseEntity<String> apiReportscontrollerReporttype() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/withDeletedBooks")
    public ResponseEntity<Boolean> apiReportscontrollerWithdeletedbooks() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithDeletedBooks());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/billed")
    public ResponseEntity<Double> apiReportscontrollerBilled() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilled());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/searchKeyword")
    public ResponseEntity<ReportsControllerSearchKeywordView> apiReportscontrollerSearchkeyword() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(toReportsControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsControllerSearchKeywordView(String billNo, String itemName) {}

    private static ReportsControllerSearchKeywordView toReportsControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new ReportsControllerSearchKeywordView(source.getBillNo(), source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/fromDate")
    public ResponseEntity<Date> apiReportscontrollerFromdate() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/smsText")
    public ResponseEntity<String> apiReportscontrollerSmstext() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/methodType")
    public ResponseEntity<String> apiReportscontrollerMethodtype() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMethodType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/paidByPatient")
    public ResponseEntity<Double> apiReportscontrollerPaidbypatient() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/paidByCompany")
    public ResponseEntity<Double> apiReportscontrollerPaidbycompany() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/cashBookNumber")
    public ResponseEntity<String> apiReportscontrollerCashbooknumber() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashBookNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportsController/dischargedStatus")
    public ResponseEntity<String> apiReportscontrollerDischargedstatus() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargedStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsController/remarks")
    public ResponseEntity<String> apiReportscontrollerRemarks() {
        ReportsController bean = reportsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRemarks());
    }
}
