package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.opd.OpdReportController;
import com.divudi.adapters.out.legacy.core.data.BillItemReportBundle;
import com.divudi.adapters.out.legacy.core.data.HospitalDoctorFeeBundle;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.data.dto.LabDailySummaryDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhOpdReportControllerEndpoints {

    private final ObjectProvider<OpdReportController> opdReportControllerProvider;
    private final ApplicationGates gates;

    public RhOpdReportControllerEndpoints(ObjectProvider<OpdReportController> opdReportControllerProvider, ApplicationGates gates) {
        this.opdReportControllerProvider = opdReportControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionCashValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditioncashvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionDiscountValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductiondiscountvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionDiscountValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdReportController/navigateToBillItemReport")
    public ResponseEntity<Void> apiOpdreportcontrollerNavigatetobillitemreport() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.navigateToBillItemReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/fromDate")
    public ResponseEntity<Date> apiOpdreportcontrollerFromdate() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.generateBillItemReport();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/hospitalDoctorFeeBundle")
    public ResponseEntity<OpdReportControllerHospitalDoctorFeeBundleView> apiOpdreportcontrollerHospitaldoctorfeebundle() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(toOpdReportControllerHospitalDoctorFeeBundleView(bean.getHospitalDoctorFeeBundle()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdReportControllerHospitalDoctorFeeBundleView(Double grandDoctorFeeTotal, Double grandHospitalFeeTotal, Double grandTotal) {}

    private static OpdReportControllerHospitalDoctorFeeBundleView toOpdReportControllerHospitalDoctorFeeBundleView(HospitalDoctorFeeBundle source) {
        return source == null ? null : new OpdReportControllerHospitalDoctorFeeBundleView(source.getGrandDoctorFeeTotal(), source.getGrandHospitalFeeTotal(), source.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionInwardCreditValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductioninwardcreditvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionInwardCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdReportController/navigateToOpdIncomeReportDto")
    public ResponseEntity<Void> apiOpdreportcontrollerNavigatetoopdincomereportdto() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.navigateToOpdIncomeReportDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/labDailySummaryDtos")
    public ResponseEntity<List<OpdReportControllerLabDailySummaryDtosView>> apiOpdreportcontrollerLabdailysummarydtos() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        List<LabDailySummaryDTO> legacyItems = bean.getLabDailySummaryDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toOpdReportControllerLabDailySummaryDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdReportControllerLabDailySummaryDtosView(Double cardValue, Double cashValue, Double creditValue, Double discount, Double inwardCreditValue, String itemName, Double onlineSettlementValue, Double otherValue, Double serviceCharge, Double total) {}

    private static OpdReportControllerLabDailySummaryDtosView toOpdReportControllerLabDailySummaryDtosView(LabDailySummaryDTO source) {
        return source == null ? null : new OpdReportControllerLabDailySummaryDtosView(source.getCardValue(), source.getCashValue(), source.getCreditValue(), source.getDiscount(), source.getInwardCreditValue(), source.getItemName(), source.getOnlineSettlementValue(), source.getOtherValue(), source.getServiceCharge(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionServiceChargeValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductionservicechargevalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionServiceChargeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionTotalValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditiontotalvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdReportController/navigateToOpdIncomeDailySummary")
    public ResponseEntity<Void> apiOpdreportcontrollerNavigatetoopdincomedailysummary() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.navigateToOpdIncomeDailySummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionCashValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductioncashvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/bundleReport")
    public ResponseEntity<OpdReportControllerBundleReportView> apiOpdreportcontrollerBundlereport() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(toOpdReportControllerBundleReportView(bean.getBundleReport(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdReportControllerBundleReportView(@JsonInclude(JsonInclude.Include.NON_NULL) List<OpdReportControllerBundleReportReportTemplateRowsView> reportTemplateRows) {}

    private static OpdReportControllerBundleReportView toOpdReportControllerBundleReportView(ReportTemplateRowBundle source, ApplicationGates gates) {
        return source == null ? null : new OpdReportControllerBundleReportView(gates.g12() ? (source.getReportTemplateRows() == null ? null : source.getReportTemplateRows().stream().map(item -> toOpdReportControllerBundleReportReportTemplateRowsView(item)).toList()) : null);
    }

    public record OpdReportControllerBundleReportReportTemplateRowsView(double cardValue, double cashValue, double creditValue, Double discount, String itemName, Long long1, Long long2, Long long3, Double serviceCharge, Double total) {}

    private static OpdReportControllerBundleReportReportTemplateRowsView toOpdReportControllerBundleReportReportTemplateRowsView(ReportTemplateRow source) {
        return source == null ? null : new OpdReportControllerBundleReportReportTemplateRowsView(source.getCardValue(), source.getCashValue(), source.getCreditValue(), source.getDiscount(), source.getItemName(), source.getLong1(), source.getLong2(), source.getLong3(), source.getServiceCharge(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionCreditValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditioncreditvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/toDate")
    public ResponseEntity<Date> apiOpdreportcontrollerTodate() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.generateBillItemReport();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionDiscountValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditiondiscountvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionDiscountValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/billItemReportBundle")
    public ResponseEntity<OpdReportControllerBillItemReportBundleView> apiOpdreportcontrollerBillitemreportbundle() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.generateBillItemReport();
        return ResponseEntity.ok(toOpdReportControllerBillItemReportBundleView(bean.getBillItemReportBundle()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdReportControllerBillItemReportBundleView(Double grandDiscountTotal, Double grandHospitalFeeTotal, Double grandStaffFeeTotal, Double grandTotal) {}

    private static OpdReportControllerBillItemReportBundleView toOpdReportControllerBillItemReportBundleView(BillItemReportBundle source) {
        return source == null ? null : new OpdReportControllerBillItemReportBundleView(source.getGrandDiscountTotal(), source.getGrandHospitalFeeTotal(), source.getGrandStaffFeeTotal(), source.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionCardValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditioncardvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionCardValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionInwardCreditValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditioninwardcreditvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionInwardCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdReportController/navigateToPatientIndicationsReport")
    public ResponseEntity<Void> apiOpdreportcontrollerNavigatetopatientindicationsreport() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.navigateToPatientIndicationsReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionOtherValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductionothervalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionOtherValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionFundTransferValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditionfundtransfervalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionFundTransferValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdReportController/navigateToHospitalDoctorFeeReport")
    public ResponseEntity<Void> apiOpdreportcontrollerNavigatetohospitaldoctorfeereport() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        bean.navigateToHospitalDoctorFeeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionTotalValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductiontotalvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionOtherValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditionothervalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionOtherValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionFundTransferValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductionfundtransfervalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionFundTransferValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalAdditionServiceChargeValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaladditionservicechargevalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionServiceChargeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionCreditValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductioncreditvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpdreportcontrollerPaymentmethod() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdReportController/totalDeductionCardValue")
    public ResponseEntity<Double> apiOpdreportcontrollerTotaldeductioncardvalue() {
        OpdReportController bean = opdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDeductionCardValue());
    }
}
