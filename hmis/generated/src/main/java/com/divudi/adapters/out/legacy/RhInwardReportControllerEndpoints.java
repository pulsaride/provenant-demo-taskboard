package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardReportController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.InwardIncomeDoctorSpecialtyDTO;
import com.divudi.core.data.dto.PaymentTypeAdmissionDTO;
import com.divudi.domain.core.data.dto.SurgeryCountSurgeryWiseDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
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
public class RhInwardReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InwardReportController> inwardReportControllerProvider;

    public RhInwardReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InwardReportController> inwardReportControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.inwardReportControllerProvider = inwardReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/ccPaidTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerCcpaidtotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/invoiceApprovedFromDate")
    public ResponseEntity<Date> apiInwardreportcontrollerInvoiceapprovedfromdate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dueTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerDuetotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/lineChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerLinechartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLineChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/fromDate")
    public ResponseEntity<Date> apiInwardreportcontrollerFromdate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dischargeToDate")
    public ResponseEntity<Date> apiInwardreportcontrollerDischargetodate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/toDate")
    public ResponseEntity<Date> apiInwardreportcontrollerTodate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/guardian")
    public ResponseEntity<Boolean> apiInwardreportcontrollerGuardian() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isGuardian());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/person")
    public ResponseEntity<Boolean> apiInwardreportcontrollerPerson() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPerson());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalCancelledBill")
    public ResponseEntity<Double> apiInwardreportcontrollerTotalcancelledbill() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCancelledBill());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentTypeBarChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerPaymenttypebarchartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentTypeBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentMethord")
    public ResponseEntity<Boolean> apiInwardreportcontrollerPaymentmethord() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPaymentMethord());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/specialtyLineChartImage")
    public ResponseEntity<String> apiInwardreportcontrollerSpecialtylinechartimage() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSpecialtyLineChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/surgeryWiseBarChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerSurgerywisebarchartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryWiseBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paid")
    public ResponseEntity<Double> apiInwardreportcontrollerPaid() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/surgeryCountSurgeryWiseList")
    public ResponseEntity<List<InwardReportControllerSurgeryCountSurgeryWiseListView>> apiInwardreportcontrollerSurgerycountsurgerywiselist() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        List<SurgeryCountSurgeryWiseDTO> legacyItems = bean.getSurgeryCountSurgeryWiseList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerSurgeryCountSurgeryWiseListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerSurgeryCountSurgeryWiseListView(@JsonInclude(JsonInclude.Include.NON_NULL) Integer april, @JsonInclude(JsonInclude.Include.NON_NULL) Integer august, @JsonInclude(JsonInclude.Include.NON_NULL) Integer december, @JsonInclude(JsonInclude.Include.NON_NULL) Integer february, boolean grandTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Integer january, @JsonInclude(JsonInclude.Include.NON_NULL) Integer july, @JsonInclude(JsonInclude.Include.NON_NULL) Integer june, @JsonInclude(JsonInclude.Include.NON_NULL) Integer march, @JsonInclude(JsonInclude.Include.NON_NULL) Integer may, @JsonInclude(JsonInclude.Include.NON_NULL) Integer november, @JsonInclude(JsonInclude.Include.NON_NULL) Integer october, @JsonInclude(JsonInclude.Include.NON_NULL) Integer september, String surgeryCategory, String surgeryName, int yearTotal) {}

    private static InwardReportControllerSurgeryCountSurgeryWiseListView toInwardReportControllerSurgeryCountSurgeryWiseListView(SurgeryCountSurgeryWiseDTO source) {
        return source == null ? null : new InwardReportControllerSurgeryCountSurgeryWiseListView(null, null, null, null, source.isGrandTotal(), null, null, null, null, null, null, null, null, source.getSurgeryCategory(), source.getSurgeryName(), source.getYearTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportController/listBhtViceIncome")
    public ResponseEntity<Void> apiInwardreportcontrollerListbhtviceincome(@RequestBody InwardReportControllerListBhtViceIncomeRequest body) {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listBhtViceIncome();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardReportControllerListBhtViceIncomeRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalVatCalculatedValue")
    public ResponseEntity<Double> apiInwardreportcontrollerTotalvatcalculatedvalue() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVatCalculatedValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/patientPaidTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerPatientpaidtotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/toYearEndDate")
    public ResponseEntity<Date> apiInwardreportcontrollerToyearenddate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToYearEndDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeTotalBillDiscount")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincometotalbilldiscount() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeTotalBillDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardreportcontrollerPaymentmethod() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/reportType")
    public ResponseEntity<String> apiInwardreportcontrollerReporttype() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/withFooter")
    public ResponseEntity<Boolean> apiInwardreportcontrollerWithfooter() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithFooter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeTotalPatientPay")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincometotalpatientpay() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeTotalPatientPay());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/invoiceApprovedToDate")
    public ResponseEntity<Date> apiInwardreportcontrollerInvoiceapprovedtodate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/total")
    public ResponseEntity<Double> apiInwardreportcontrollerTotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/finalBillTotal")
    public ResponseEntity<Boolean> apiInwardreportcontrollerFinalbilltotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFinalBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeTotalSponsorPay")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincometotalsponsorpay() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeTotalSponsorPay());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/addmitDetails")
    public ResponseEntity<Boolean> apiInwardreportcontrollerAddmitdetails() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAddmitDetails());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/doctorBarChartImage")
    public ResponseEntity<String> apiInwardreportcontrollerDoctorbarchartimage() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorBarChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/creditPaidAmount")
    public ResponseEntity<Boolean> apiInwardreportcontrollerCreditpaidamount() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditPaidAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dateBasis")
    public ResponseEntity<String> apiInwardreportcontrollerDatebasis() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/admissionReportProcessedAt")
    public ResponseEntity<Date> apiInwardreportcontrollerAdmissionreportprocessedat() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionReportProcessedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/bhtNo")
    public ResponseEntity<Boolean> apiInwardreportcontrollerBhtno() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/calTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerCaltotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/admissionReportProcessedBy")
    public ResponseEntity<String> apiInwardreportcontrollerAdmissionreportprocessedby() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionReportProcessedBy());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalValuesSpcDocIncome")
    public ResponseEntity<InwardReportControllerTotalValuesSpcDocIncomeView> apiInwardreportcontrollerTotalvaluesspcdocincome() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(toInwardReportControllerTotalValuesSpcDocIncomeView(bean.getTotalValuesSpcDocIncome()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerTotalValuesSpcDocIncomeView(Double docFee, Double hosFee, Double totalCharge) {}

    private static InwardReportControllerTotalValuesSpcDocIncomeView toInwardReportControllerTotalValuesSpcDocIncomeView(InwardIncomeDoctorSpecialtyDTO source) {
        return source == null ? null : new InwardReportControllerTotalValuesSpcDocIncomeView(source.getDocFee(), source.getHosFee(), source.getTotalCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/netPaid")
    public ResponseEntity<Double> apiInwardreportcontrollerNetpaid() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentType")
    public ResponseEntity<String> apiInwardreportcontrollerPaymenttype() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/patientCode")
    public ResponseEntity<String> apiInwardreportcontrollerPatientcode() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientCode());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/admissionDischargeStatus")
    public ResponseEntity<String> apiInwardreportcontrollerAdmissiondischargestatus() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionDischargeStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/surgeryWiseLineChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerSurgerywiselinechartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryWiseLineChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentTypeAdmissionCountList")
    public ResponseEntity<List<InwardReportControllerPaymentTypeAdmissionCountListView>> apiInwardreportcontrollerPaymenttypeadmissioncountlist() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        List<PaymentTypeAdmissionDTO> legacyItems = bean.getPaymentTypeAdmissionCountList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerPaymentTypeAdmissionCountListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerPaymentTypeAdmissionCountListView(long cash, long cashToBeClaim, long credit, boolean isGrandTotal, String monthName, long total) {}

    private static InwardReportControllerPaymentTypeAdmissionCountListView toInwardReportControllerPaymentTypeAdmissionCountListView(PaymentTypeAdmissionDTO source) {
        return source == null ? null : new InwardReportControllerPaymentTypeAdmissionCountListView(source.getCash(), source.getCashToBeClaim(), source.getCredit(), source.isIsGrandTotal(), source.getMonthName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/room")
    public ResponseEntity<Boolean> apiInwardreportcontrollerRoom() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRoom());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/specialtyBarChartImage")
    public ResponseEntity<String> apiInwardreportcontrollerSpecialtybarchartimage() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSpecialtyBarChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/fromYearStartDate")
    public ResponseEntity<Date> apiInwardreportcontrollerFromyearstartdate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromYearStartDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/patientCategory")
    public ResponseEntity<String> apiInwardreportcontrollerPatientcategory() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientCategory());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/netTotals")
    public ResponseEntity<Double> apiInwardreportcontrollerNettotals() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalRefundBill")
    public ResponseEntity<Double> apiInwardreportcontrollerTotalrefundbill() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRefundBill());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/differentAmount")
    public ResponseEntity<Boolean> apiInwardreportcontrollerDifferentamount() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDifferentAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/refDoctor")
    public ResponseEntity<Boolean> apiInwardreportcontrollerRefdoctor() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRefDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/specialtyBarChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerSpecialtybarchartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSpecialtyBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/vatRegNo")
    public ResponseEntity<String> apiInwardreportcontrollerVatregno() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVatRegNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/calculatedAmount")
    public ResponseEntity<Boolean> apiInwardreportcontrollerCalculatedamount() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCalculatedAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeNoPaymentMethodTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincomenopaymentmethodtotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeNoPaymentMethodTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dischargeType")
    public ResponseEntity<String> apiInwardreportcontrollerDischargetype() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/creditCompany")
    public ResponseEntity<Boolean> apiInwardreportcontrollerCreditcompany() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/billedBy")
    public ResponseEntity<Boolean> apiInwardreportcontrollerBilledby() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledBy());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalBilledBill")
    public ResponseEntity<Double> apiInwardreportcontrollerTotalbilledbill() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBilledBill());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/doctorLineChartImage")
    public ResponseEntity<String> apiInwardreportcontrollerDoctorlinechartimage() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorLineChartImage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeCreditTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincomecredittotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeCreditTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/withProfessionalFee")
    public ResponseEntity<Boolean> apiInwardreportcontrollerWithprofessionalfee() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dischargeDate")
    public ResponseEntity<Boolean> apiInwardreportcontrollerDischargedate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDischargeDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/withoutCancelBHT")
    public ResponseEntity<Boolean> apiInwardreportcontrollerWithoutcancelbht() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithoutCancelBHT());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/developers")
    public ResponseEntity<Boolean> apiInwardreportcontrollerDevelopers() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDevelopers());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/barChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerBarchartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paymentTypeLineChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerPaymenttypelinechartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentTypeLineChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/totalVat")
    public ResponseEntity<Double> apiInwardreportcontrollerTotalvat() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVat());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/ipIncomeCashTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerIpincomecashtotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIpIncomeCashTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/grossTotals")
    public ResponseEntity<Double> apiInwardreportcontrollerGrosstotals() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrossTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/visitType")
    public ResponseEntity<String> apiInwardreportcontrollerVisittype() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/specialtyLineChartModel")
    public ResponseEntity<String> apiInwardreportcontrollerSpecialtylinechartmodel() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSpecialtyLineChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/discounts")
    public ResponseEntity<Double> apiInwardreportcontrollerDiscounts() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscounts());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/invoceNo")
    public ResponseEntity<String> apiInwardreportcontrollerInvoceno() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/byDoctor")
    public ResponseEntity<Boolean> apiInwardreportcontrollerBydoctor() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getByDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardreportcontrollerAdmissionstatus() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController/surgeryHeaders")
    public ResponseEntity<List<String>> apiInwardreportcontrollerSurgeryheaders() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryHeaders());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/netTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerNettotal() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/paidByPatient")
    public ResponseEntity<Boolean> apiInwardreportcontrollerPaidbypatient() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPaidByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/creditPaid")
    public ResponseEntity<Double> apiInwardreportcontrollerCreditpaid() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dischargeFromDate")
    public ResponseEntity<Date> apiInwardreportcontrollerDischargefromdate() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController/dueAmount")
    public ResponseEntity<Boolean> apiInwardreportcontrollerDueamount() {
        InwardReportController bean = inwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isDueAmount());
    }
}
