package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.LaborataryReportController;
import com.divudi.core.data.ItemLight;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.TestWiseCountReport;
import com.divudi.core.data.Title;
import com.divudi.core.data.dto.CancelledBillDTO;
import com.divudi.core.data.dto.PatientInvestigationDTO;
import com.divudi.core.data.dto.TestCountDTO;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLaborataryReportControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<LaborataryReportController> laborataryReportControllerProvider;
    private final ApplicationGates gates;

    public RhLaborataryReportControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<LaborataryReportController> laborataryReportControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.laborataryReportControllerProvider = laborataryReportControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionDiscountValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductiondiscountvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionDiscountValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryCardIncomeReportFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaboratarycardincomereportfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryCardIncomeReportFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionOnlineSettlementValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductiononlinesettlementvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionOnlineSettlementValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/cancelledLabBills")
    public ResponseEntity<List<LaborataryReportControllerCancelledLabBillsView>> apiLaborataryreportcontrollerCancelledlabbills() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<CancelledBillDTO> legacyItems = bean.getCancelledLabBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerCancelledLabBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerCancelledLabBillsView(Double absoluteAmount, String billTypeLabel, String billedAt, String cancelBillNumber, String cancelledAt, String cancelledByDisplay, String originalBillNumber, PaymentMethod paymentMethod, String reasonForCancel) {}

    private static LaborataryReportControllerCancelledLabBillsView toLaborataryReportControllerCancelledLabBillsView(CancelledBillDTO source) {
        return source == null ? null : new LaborataryReportControllerCancelledLabBillsView(source.getAbsoluteAmount(), source.getBillTypeLabel(), source.getBilledAt() == null ? "" : String.valueOf(source.getBilledAt()), source.getCancelBillNumber(), source.getCancelledAt() == null ? "" : String.valueOf(source.getCancelledAt()), source.getCancelledByDisplay(), source.getOriginalBillNumber(), source.getPaymentMethod(), source.getReasonForCancel());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionInwardCreditValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditioninwardcreditvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionInwardCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/downloadInvestigationPriceListExcel")
    public ResponseEntity<Void> apiLaborataryreportcontrollerDownloadinvestigationpricelistexcel(@RequestBody LaborataryReportControllerDownloadInvestigationPriceListExcelRequest body) {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = departmentControllerBean.getLabs();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.downloadInvestigationPriceListExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LaborataryReportControllerDownloadInvestigationPriceListExcelRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionOnlineSettlementValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditiononlinesettlementvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionOnlineSettlementValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionDiscountValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditiondiscountvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionDiscountValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaboratarytestwisecountreportdtofromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalNetHosFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalnethosfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/testWiseCounts")
    public ResponseEntity<List<LaborataryReportControllerTestWiseCountsView>> apiLaborataryreportcontrollerTestwisecounts() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<TestWiseCountReport> legacyItems = bean.getTestWiseCounts();
        boolean g587 = gates.g587();
        boolean g589 = gates.g589();
        boolean g591 = gates.g591();
        boolean g592 = gates.g592();
        boolean g593 = gates.g593();
        boolean g594 = gates.g594();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerTestWiseCountsView(legacyItem, g587, g589, g591, g592, g593, g594)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerTestWiseCountsView(@JsonInclude(JsonInclude.Include.NON_NULL) Double ccFee, Long count, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) Double hosFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double otherFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double proFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double reagentFee, String testName, Double total) {}

    private static LaborataryReportControllerTestWiseCountsView toLaborataryReportControllerTestWiseCountsView(TestWiseCountReport source, boolean g587, boolean g589, boolean g591, boolean g592, boolean g593, boolean g594) {
        return source == null ? null : new LaborataryReportControllerTestWiseCountsView(g587 ? (source.getCcFee()) : null, source.getCount(), g591 ? (source.getDiscount()) : null, g589 ? (source.getHosFee()) : null, g592 ? (source.getOtherFee()) : null, g593 ? (source.getProFee()) : null, g594 ? (source.getReagentFee()) : null, source.getTestName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalOtherFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalotherfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOtherFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/billLights")
    public ResponseEntity<List<LaborataryReportControllerBillLightsView>> apiLaborataryreportcontrollerBilllights() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<BillLight> legacyItems = bean.getBillLights();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerBillLightsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerBillLightsView(String billDate, String billItemNames, String billNo, String patientAge, String patientName) {}

    private static LaborataryReportControllerBillLightsView toLaborataryReportControllerBillLightsView(BillLight source) {
        return source == null ? null : new LaborataryReportControllerBillLightsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillItemNames(), source.getBillNo(), source.getPatientAge(), source.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryInwardOrderReportFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaborataryinwardorderreportfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryInwardOrderReportFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalAdditionalFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditionalfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/testWiseCountDtos")
    public ResponseEntity<List<LaborataryReportControllerTestWiseCountDtosView>> apiLaborataryreportcontrollerTestwisecountdtos() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<TestCountDTO> legacyItems = bean.getTestWiseCountDtos();
        boolean g587 = gates.g587();
        boolean g589 = gates.g589();
        boolean g591 = gates.g591();
        boolean g592 = gates.g592();
        boolean g593 = gates.g593();
        boolean g594 = gates.g594();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerTestWiseCountDtosView(legacyItem, g587, g589, g591, g592, g593, g594)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerTestWiseCountDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) Double ccFee, Long count, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) Double hosFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double otherFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double proFee, @JsonInclude(JsonInclude.Include.NON_NULL) Double reagentFee, String testName, Double total) {}

    private static LaborataryReportControllerTestWiseCountDtosView toLaborataryReportControllerTestWiseCountDtosView(TestCountDTO source, boolean g587, boolean g589, boolean g591, boolean g592, boolean g593, boolean g594) {
        return source == null ? null : new LaborataryReportControllerTestWiseCountDtosView(g587 ? (source.getCcFee()) : null, source.getCount(), g591 ? (source.getDiscount()) : null, g589 ? (source.getHosFee()) : null, g592 ? (source.getOtherFee()) : null, g593 ? (source.getProFee()) : null, g594 ? (source.getReagentFee()) : null, source.getTestName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/cancelledLabBillsProcessedBy")
    public ResponseEntity<String> apiLaborataryreportcontrollerCancelledlabbillsprocessedby() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledLabBillsProcessedBy());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/itemList")
    public ResponseEntity<List<LaborataryReportControllerItemListView>> apiLaborataryreportcontrollerItemlist() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<PatientInvestigationDTO> legacyItems = bean.getItemList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerItemListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerItemListView(String bhtNo, String billDate, String billNumber, Sex gender, String patientAge, String patientName, Title patientTitle) {}

    private static LaborataryReportControllerItemListView toLaborataryReportControllerItemListView(PatientInvestigationDTO source) {
        return source == null ? null : new LaborataryReportControllerItemListView(source.getBhtNo(), source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillNumber(), source.getGender(), source.getPatientAge(), source.getPatientName(), source.getPatientTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalCount")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalcount() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionOtherValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditionothervalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionOtherValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaboratarySummaryFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaboratarysummaryfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaboratarySummaryFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionTotalValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditiontotalvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalProFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalprofee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalProFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/processLaboratoryAllIncomeSummary")
    public ResponseEntity<Void> apiLaborataryreportcontrollerProcesslaboratoryallincomesummary(@RequestBody LaborataryReportControllerProcessLaboratoryAllIncomeSummaryRequest body) {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.processLaboratoryAllIncomeSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LaborataryReportControllerProcessLaboratoryAllIncomeSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionServiceChargeValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductionservicechargevalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionServiceChargeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionCardValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductioncardvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCardValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryTestWiseCountReportFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaboratarytestwisecountreportfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryTestWiseCountReportFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalDiscount")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldiscount() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalServiceCharge")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalservicecharge() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalServiceCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryIncomeReportFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaborataryincomereportfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryIncomeReportFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalHospitalFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalhospitalfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHospitalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/opdLabBills")
    public ResponseEntity<Boolean> apiLaborataryreportcontrollerOpdlabbills() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isOpdLabBills());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionServiceChargeValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditionservicechargevalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionServiceChargeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/toDate")
    public ResponseEntity<Date> apiLaborataryreportcontrollerTodate() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/ccLabBills")
    public ResponseEntity<Boolean> apiLaborataryreportcontrollerCclabbills() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCcLabBills());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionOtherValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductionothervalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionOtherValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionTotalValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductiontotalvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalHosFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalhosfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/visitType")
    public ResponseEntity<String> apiLaborataryreportcontrollerVisittype() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionCreditValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductioncreditvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/cancelledLabBillsTotalAmount")
    public ResponseEntity<Double> apiLaborataryreportcontrollerCancelledlabbillstotalamount() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledLabBillsTotalAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/investigationPriceList")
    public ResponseEntity<List<LaborataryReportControllerInvestigationPriceListView>> apiLaborataryreportcontrollerInvestigationpricelist() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        List<ItemLight> legacyItems = bean.getInvestigationPriceList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaborataryReportControllerInvestigationPriceListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaborataryReportControllerInvestigationPriceListView(String code, String name, Double total) {}

    private static LaborataryReportControllerInvestigationPriceListView toLaborataryReportControllerInvestigationPriceListView(ItemLight source) {
        return source == null ? null : new LaborataryReportControllerInvestigationPriceListView(source.getCode(), source.getName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionCardValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditioncardvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCardValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/generateInvestigationPriceList")
    public ResponseEntity<Void> apiLaborataryreportcontrollerGenerateinvestigationpricelist(@RequestBody LaborataryReportControllerGenerateInvestigationPriceListRequest body) {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = departmentControllerBean.getLabs();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.generateInvestigationPriceList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LaborataryReportControllerGenerateInvestigationPriceListRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionCashValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditioncashvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalCCFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalccfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCCFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalReagentFee")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalreagentfee() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalReagentFee());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolaboratarytestwiseregentcostreportfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/inpatientLabBills")
    public ResponseEntity<Boolean> apiLaborataryreportcontrollerInpatientlabbills() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInpatientLabBills());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/fromDate")
    public ResponseEntity<Date> apiLaborataryreportcontrollerFromdate() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/cancelledLabBillsCount")
    public ResponseEntity<Long> apiLaborataryreportcontrollerCancelledlabbillscount() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledLabBillsCount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToInvestigationPriceListFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetoinvestigationpricelistfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToInvestigationPriceListFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToBillItemListForCreditCompany")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetobillitemlistforcreditcompany() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToBillItemListForCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/reset9BData")
    public ResponseEntity<Void> apiLaborataryreportcontrollerReset9bdata() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.reset9BData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionInwardCreditValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductioninwardcreditvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionInwardCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalDeductionCashValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaldeductioncashvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/cancelledLabBillsProcessedAt")
    public ResponseEntity<Date> apiLaborataryreportcontrollerCancelledlabbillsprocessedat() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledLabBillsProcessedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laborataryReportController/totalNetTotal")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotalnettotal() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laborataryReportController/totalAdditionCreditValue")
    public ResponseEntity<Double> apiLaborataryreportcontrollerTotaladditioncreditvalue() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaborataryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laborataryReportController/navigateToLabCancelledBillListFromLabAnalytics")
    public ResponseEntity<Void> apiLaborataryreportcontrollerNavigatetolabcancelledbilllistfromlabanalytics() {
        LaborataryReportController bean = laborataryReportControllerProvider.getObject();
        bean.navigateToLabCancelledBillListFromLabAnalytics();
        return ResponseEntity.noContent().build();
    }
}
