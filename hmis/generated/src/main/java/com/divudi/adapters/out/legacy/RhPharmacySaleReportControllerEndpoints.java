package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.PharmacySaleReportController;
import com.divudi.adapters.out.legacy.bean.report.PharmacySaleReportController.PaymentSchemeSummery;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacyPaymetMethodSummery;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacySummery;
import com.divudi.domain.core.data.dto.CategoryMovementReportDTO;
import com.divudi.domain.core.data.dto.PharmacyGrnBillItemDTO;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
import com.divudi.domain.core.data.table.String1Value6;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Vmp;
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
public class RhPharmacySaleReportControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PharmacySaleReportController> pharmacySaleReportControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacySaleReportControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PharmacySaleReportController> pharmacySaleReportControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.pharmacySaleReportControllerProvider = pharmacySaleReportControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/saleValuesCheque")
    public ResponseEntity<List<PharmacySaleReportControllerSaleValuesChequeView>> apiPharmacysalereportcontrollerSalevaluescheque() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getSaleValuesCheque();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerSaleValuesChequeView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerSaleValuesChequeView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerSaleValuesChequeView toPharmacySaleReportControllerSaleValuesChequeView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerSaleValuesChequeView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createItemListOneItemHasGreterThanOneDistributorOther")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreateitemlistoneitemhasgreterthanonedistributorother() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.createItemListOneItemHasGreterThanOneDistributorOther();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuerv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnRegistory")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrnregistory() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnRegistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequenv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalTransferReceive")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotaltransferreceive() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalTransferReceive());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwsslipcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportUnitIssueBill")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportunitissuebill() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportUnitIssueBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantCreditTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantcredittotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCreditTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequecc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/wholeSaleValuesCheque")
    public ResponseEntity<List<PharmacySaleReportControllerWholeSaleValuesChequeView>> apiPharmacysalereportcontrollerWholesalevaluescheque() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getWholeSaleValuesCheque();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerWholeSaleValuesChequeView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerWholeSaleValuesChequeView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerWholeSaleValuesChequeView toPharmacySaleReportControllerWholeSaleValuesChequeView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerWholeSaleValuesChequeView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/billTotalWholeSale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerBilltotalwholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalWholeSale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetail")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrnpaymentdetail() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnPaymentDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacySaleReportController/makeNull")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerMakenull() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/saleValuesCash")
    public ResponseEntity<List<PharmacySaleReportControllerSaleValuesCashView>> apiPharmacysalereportcontrollerSalevaluescash() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getSaleValuesCash();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerSaleValuesCashView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerSaleValuesCashView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerSaleValuesCashView toPharmacySaleReportControllerSaleValuesCashView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerSaleValuesCashView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalDepartmentIssue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotaldepartmentissue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDepartmentIssue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/fromDate")
    public ResponseEntity<Date> apiPharmacysalereportcontrollerFromdate() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToMakeNullAndReportItemsWithoutDistributor")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetomakenullandreportitemswithoutdistributor() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToMakeNullAndReportItemsWithoutDistributor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpssliprc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequebv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueItemWithMargin")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportbhtissueitemwithmargin() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportBhtIssueItemWithMargin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequecc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequerc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/saleValuesCard")
    public ResponseEntity<List<PharmacySaleReportControllerSaleValuesCardView>> apiPharmacysalereportcontrollerSalevaluescard() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getSaleValuesCard();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerSaleValuesCardView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerSaleValuesCardView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerSaleValuesCardView toPharmacySaleReportControllerSaleValuesCardView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerSaleValuesCardView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequerv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/paymentSchemeSummerys")
    public ResponseEntity<List<PharmacySaleReportControllerPaymentSchemeSummerysView>> apiPharmacysalereportcontrollerPaymentschemesummerys() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<PaymentSchemeSummery> legacyItems = bean.getPaymentSchemeSummerys();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerPaymentSchemeSummerysView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerPaymentSchemeSummerysView(double billTotal, double cancelBillTotal, double discountTotal, String paymentScheme, double refundBillTotal) {}

    private static PharmacySaleReportControllerPaymentSchemeSummerysView toPharmacySaleReportControllerPaymentSchemeSummerysView(PaymentSchemeSummery source) {
        return source == null ? null : new PharmacySaleReportControllerPaymentSchemeSummerysView(source.getBillTotal(), source.getCancelBillTotal(), source.getDiscountTotal(), source.getPaymentScheme(), source.getRefundBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportTransferRecieveItemCount")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreporttransferrecieveitemcount() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportTransferRecieveItemCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovement")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportcategoryvicemovement() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportCategoryViceMovement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuenv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequebc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/bhtIssues")
    public ResponseEntity<List<PharmacySaleReportControllerBhtIssuesView>> apiPharmacysalereportcontrollerBhtissues() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getBhtIssues();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerBhtIssuesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerBhtIssuesView(String string, double value1, double value2, double value3, double value4, double value5, double value6) {}

    private static PharmacySaleReportControllerBhtIssuesView toPharmacySaleReportControllerBhtIssuesView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerBhtIssuesView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpsslipnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/refTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerReftotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantCashTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantcashtotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCashTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/paymentSchemeSummeryWholeSale")
    public ResponseEntity<List<PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView>> apiPharmacysalereportcontrollerPaymentschemesummerywholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<PaymentSchemeSummery> legacyItems = bean.getPaymentSchemeSummeryWholeSale();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView(double billTotal, double cancelBillTotal, double discountTotal, String paymentScheme, double refundBillTotal) {}

    private static PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView toPharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView(PaymentSchemeSummery source) {
        return source == null ? null : new PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView(source.getBillTotal(), source.getCancelBillTotal(), source.getDiscountTotal(), source.getPaymentScheme(), source.getRefundBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/items")
    public ResponseEntity<List<PharmacySaleReportControllerItemsView>> apiPharmacysalereportcontrollerItems() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<Item> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerItemsView(PharmacySaleReportControllerItemsCategoryView category, String code, Long id, String name, PharmacySaleReportControllerItemsVmpView vmp) {}

    private static PharmacySaleReportControllerItemsView toPharmacySaleReportControllerItemsView(Item source) {
        return source == null ? null : new PharmacySaleReportControllerItemsView(source.getCategory() == null ? null : toPharmacySaleReportControllerItemsCategoryView(source.getCategory()), source.getCode(), source.getId(), source.getName(), source.getVmp() == null ? null : toPharmacySaleReportControllerItemsVmpView(source.getVmp()));
    }

    public record PharmacySaleReportControllerItemsCategoryView(String name) {}

    private static PharmacySaleReportControllerItemsCategoryView toPharmacySaleReportControllerItemsCategoryView(Category source) {
        return source == null ? null : new PharmacySaleReportControllerItemsCategoryView(source.getName());
    }

    public record PharmacySaleReportControllerItemsVmpView(String name) {}

    private static PharmacySaleReportControllerItemsVmpView toPharmacySaleReportControllerItemsVmpView(Vmp source) {
        return source == null ? null : new PharmacySaleReportControllerItemsVmpView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetailBySupplier")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportpurchasedetailbysupplier() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportPurchaseDetailBySupplier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuerc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequerv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantNetTotalWholeSale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantnettotalwholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantNetTotalWholeSale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovementItemBach")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportcategoryvicemovementitembach() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportCategoryViceMovementItemBach();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/saleValuesCredit")
    public ResponseEntity<List<PharmacySaleReportControllerSaleValuesCreditView>> apiPharmacysalereportcontrollerSalevaluescredit() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getSaleValuesCredit();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerSaleValuesCreditView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerSaleValuesCreditView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerSaleValuesCreditView toPharmacySaleReportControllerSaleValuesCreditView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerSaleValuesCreditView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalOpdSale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalopdsale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOpdSale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnAndPurchaseDetail")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrnandpurchasedetail() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnAndPurchaseDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequebc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpsslipbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalMargineValue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalmarginevalue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalMargineValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/wholeSaleValuesCard")
    public ResponseEntity<List<PharmacySaleReportControllerWholeSaleValuesCardView>> apiPharmacysalereportcontrollerWholesalevaluescard() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getWholeSaleValuesCard();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerWholeSaleValuesCardView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerWholeSaleValuesCardView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerWholeSaleValuesCardView toPharmacySaleReportControllerWholeSaleValuesCardView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerWholeSaleValuesCardView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/billTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerBilltotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportPurchaseBillByDepartment")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportpurchasebillbydepartment() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportPurchaseBillByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetailBySupplier")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrnpaymentdetailbysupplier() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnPaymentDetailBySupplier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateReportBhtIssueByItem")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatereportbhtissuebyitem() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateReportBhtIssueByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/billedPaymentSummery")
    public ResponseEntity<PharmacySaleReportControllerBilledPaymentSummeryView> apiPharmacysalereportcontrollerBilledpaymentsummery() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacySaleReportControllerBilledPaymentSummeryView(bean.getBilledPaymentSummery()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerBilledPaymentSummeryView(List<PharmacySaleReportControllerBilledPaymentSummeryBillsView> bills, double cardTotal, double cashTotal, double creditTotal) {}

    private static PharmacySaleReportControllerBilledPaymentSummeryView toPharmacySaleReportControllerBilledPaymentSummeryView(PharmacyPaymetMethodSummery source) {
        return source == null ? null : new PharmacySaleReportControllerBilledPaymentSummeryView(source.getBills() == null ? null : source.getBills().stream().map(item -> toPharmacySaleReportControllerBilledPaymentSummeryBillsView(item)).toList(), source.getCardTotal(), source.getCashTotal(), source.getCreditTotal());
    }

    public record PharmacySaleReportControllerBilledPaymentSummeryBillsView(String date, double value1, double value2, double value3) {}

    private static PharmacySaleReportControllerBilledPaymentSummeryBillsView toPharmacySaleReportControllerBilledPaymentSummeryBillsView(String2Value4 source) {
        return source == null ? null : new PharmacySaleReportControllerBilledPaymentSummeryBillsView(source.getDate() == null ? "" : String.valueOf(source.getDate()), source.getValue1(), source.getValue2(), source.getValue3());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportStaffIssueBill")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportstaffissuebill() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportStaffIssueBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequebv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToPharmacyGrnReturn")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetopharmacygrnreturn() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToPharmacyGrnReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createPharmacyIssueBHT")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreatepharmacyissuebht(@RequestBody PharmacySaleReportControllerCreatePharmacyIssueBHTRequest body) {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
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
        bean.createPharmacyIssueBHT();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacySaleReportControllerCreatePharmacyIssueBHTRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuenc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/fillNonMoving")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerFillnonmoving(@RequestBody PharmacySaleReportControllerFillNonMovingRequest body) {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillNonMoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacySaleReportControllerFillNonMovingRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnDetailBySupplier")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrndetailbysupplier() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnDetailBySupplier();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuerc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToReportPharmacyRetailSaleBillList")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetoreportpharmacyretailsalebilllist() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToReportPharmacyRetailSaleBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuebc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportUnitIssueDepartmentByDepartment")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportunitissuedepartmentbydepartment() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportUnitIssueDepartmentByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToMakeNullAndItemsWithDistributor")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetomakenullanditemswithdistributor() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToMakeNullAndItemsWithDistributor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createItemWithMultipleDistributor")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreateitemwithmultipledistributor() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.createItemWithMultipleDistributor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/pharmacyGrnBillItemDTOS")
    public ResponseEntity<List<PharmacySaleReportControllerPharmacyGrnBillItemDTOSView>> apiPharmacysalereportcontrollerPharmacygrnbillitemdtos() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<PharmacyGrnBillItemDTO> legacyItems = bean.getPharmacyGrnBillItemDTOS();
        boolean g239 = gates.g239();
        boolean g240 = gates.g240();
        boolean g241 = gates.g241();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerPharmacyGrnBillItemDTOSView(legacyItem, g239, g240, g241)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerPharmacyGrnBillItemDTOSView(@JsonInclude(JsonInclude.Include.NON_NULL) String departmentName, Double freeQuantity, @JsonInclude(JsonInclude.Include.NON_NULL) Long grnBillId, String grnNo, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Long poBillId, String poNo, Double purchaseRate, Double quantity, @JsonInclude(JsonInclude.Include.NON_NULL) Double saleValue, String supplierName) {}

    private static PharmacySaleReportControllerPharmacyGrnBillItemDTOSView toPharmacySaleReportControllerPharmacyGrnBillItemDTOSView(PharmacyGrnBillItemDTO source, boolean g239, boolean g240, boolean g241) {
        return source == null ? null : new PharmacySaleReportControllerPharmacyGrnBillItemDTOSView(g239 ? (source.getDepartmentName()) : null, source.getFreeQuantity(), null, source.getGrnNo(), source.getItemName(), g240 ? (source.getNetTotal()) : null, null, source.getPoNo(), source.getPurchaseRate(), source.getQuantity(), g241 ? (source.getSaleValue()) : null, source.getSupplierName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpsslipcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalQty")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalqty() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalQty());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPurchaseValue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpurchasevalue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyBillReport")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacybillreport() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyBillReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwsslipbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/saleValuesSlip")
    public ResponseEntity<List<PharmacySaleReportControllerSaleValuesSlipView>> apiPharmacysalereportcontrollerSalevaluesslip() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getSaleValuesSlip();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerSaleValuesSlipView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerSaleValuesSlipView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerSaleValuesSlipView toPharmacySaleReportControllerSaleValuesSlipView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerSaleValuesSlipView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/canTotalWholeSale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerCantotalwholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCanTotalWholeSale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalTatalValue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotaltatalvalue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalTatalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalFreeQuantity")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalfreequantity() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalFreeQuantity());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBillItem")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportbhtissuebillitem() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportBhtIssueBillItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/unitIssues")
    public ResponseEntity<List<PharmacySaleReportControllerUnitIssuesView>> apiPharmacysalereportcontrollerUnitissues() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getUnitIssues();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerUnitIssuesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerUnitIssuesView(String string, double value1, double value2, double value3, double value4, double value5, double value6) {}

    private static PharmacySaleReportControllerUnitIssuesView toPharmacySaleReportControllerUnitIssuesView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerUnitIssuesView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetail")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportpurchasedetail() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportPurchaseDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyWholeBillReport")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacywholebillreport() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyWholeBillReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGranttotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalWholesale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalwholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalWholesale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalInwardIssue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalinwardissue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalInwardIssue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToMakeNullAndItemWithMultipleDistributors")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetomakenullanditemwithmultipledistributors() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToMakeNullAndItemWithMultipleDistributors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportIssueByDateSummary")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportissuebydatesummary() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportIssueByDateSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwsslipnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/canTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerCantotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCanTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCashRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscashrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCashRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditrc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpssliprv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuebc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem1")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportunitreportbyitem1() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportUnitReportByItem1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuebv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnDetail")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrndetail() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetomakenullanditemswithmultipledistributorsitemsonly() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequenv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSChequeNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpschequenc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSChequeNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantNetTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantnettotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createItemListWithOutItemDistributer")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreateitemlistwithoutitemdistributer() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.createItemListWithOutItemDistributer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportSummaryAll")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportsummaryall() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportSummaryAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantDiscount")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantdiscount() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuenc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequenc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createItemsDistributersWithDistributer")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreateitemsdistributerswithdistributer() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.createItemsDistributersWithDistributer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardCC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardcc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/labBhtIssueBilledBillTotals")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerLabbhtissuebilledbilltotals() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLabBhtIssueBilledBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/wholeSaleValuesCredit")
    public ResponseEntity<List<PharmacySaleReportControllerWholeSaleValuesCreditView>> apiPharmacysalereportcontrollerWholesalevaluescredit() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getWholeSaleValuesCredit();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerWholeSaleValuesCreditView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerWholeSaleValuesCreditView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerWholeSaleValuesCreditView toPharmacySaleReportControllerWholeSaleValuesCreditView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerWholeSaleValuesCreditView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCardBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscardbv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCardBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwssliprv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportCredit")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportcredit() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportCredit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/wholeSaleValuesCash")
    public ResponseEntity<List<PharmacySaleReportControllerWholeSaleValuesCashView>> apiPharmacysalereportcontrollerWholesalevaluescash() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getWholeSaleValuesCash();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerWholeSaleValuesCashView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerWholeSaleValuesCashView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerWholeSaleValuesCashView toPharmacySaleReportControllerWholeSaleValuesCashView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerWholeSaleValuesCashView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwsslipbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/billedSummery")
    public ResponseEntity<PharmacySaleReportControllerBilledSummeryView> apiPharmacysalereportcontrollerBilledsummery() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacySaleReportControllerBilledSummeryView(bean.getBilledSummery()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerBilledSummeryView(Double billedTotal, List<PharmacySaleReportControllerBilledSummeryBillsView> bills, Double cancelledTotal, Long count, Double refundedTotal) {}

    private static PharmacySaleReportControllerBilledSummeryView toPharmacySaleReportControllerBilledSummeryView(PharmacySummery source) {
        return source == null ? null : new PharmacySaleReportControllerBilledSummeryView(source.getBilledTotal(), source.getBills() == null ? null : source.getBills().stream().map(item -> toPharmacySaleReportControllerBilledSummeryBillsView(item)).toList(), source.getCancelledTotal(), source.getCount(), source.getRefundedTotal());
    }

    public record PharmacySaleReportControllerBilledSummeryBillsView(String date, Long longValue1, String string, Double value1, Double value2, Double value3) {}

    private static PharmacySaleReportControllerBilledSummeryBillsView toPharmacySaleReportControllerBilledSummeryBillsView(String1Value3 source) {
        return source == null ? null : new PharmacySaleReportControllerBilledSummeryBillsView(source.getDate() == null ? "" : String.valueOf(source.getDate()), source.getLongValue1(), source.getString(), source.getValue1(), source.getValue2(), source.getValue3());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpsslipnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueBV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuebv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueBV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalDisposal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotaldisposal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDisposal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/createPharmacyReport")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerCreatepharmacyreport(@RequestBody PharmacySaleReportControllerCreatePharmacyReportRequest body) {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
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
        bean.createPharmacyReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacySaleReportControllerCreatePharmacyReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/categoryMovementReportDtos")
    public ResponseEntity<List<PharmacySaleReportControllerCategoryMovementReportDtosView>> apiPharmacysalereportcontrollerCategorymovementreportdtos() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<CategoryMovementReportDTO> legacyItems = bean.getCategoryMovementReportDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerCategoryMovementReportDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerCategoryMovementReportDtosView(Double departmentIssue, Double disposal, Double disposalQty, Double inwardIssue, String itemCode, Long itemId, String itemName, Double marginValue, Double opdSale, Double purchaseValue, String rowType, Double total, Double totalQty, Double transferReceive, Double wholesale) {}

    private static PharmacySaleReportControllerCategoryMovementReportDtosView toPharmacySaleReportControllerCategoryMovementReportDtosView(CategoryMovementReportDTO source) {
        return source == null ? null : new PharmacySaleReportControllerCategoryMovementReportDtosView(source.getDepartmentIssue(), source.getDisposal(), source.getDisposalQty(), source.getInwardIssue(), source.getItemCode(), source.getItemId(), source.getItemName(), source.getMarginValue(), source.getOpdSale(), source.getPurchaseValue(), source.getRowType(), source.getTotal(), source.getTotalQty(), source.getTransferReceive(), source.getWholesale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportunitreportbyitem() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportUnitReportByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalereportcontrollerPaymentmethod() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportGrnBillItem")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportgrnbillitem() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportGrnBillItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwssliprc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSChequeRC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwschequerc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSChequeRC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSSlipNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwsslipnv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSSlipNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCardNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscardnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCardNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalUnitIssueNV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalunitissuenv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalUnitIssueNV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssue")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissue() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigateToViewListOfPharmacyReturnWithoutTracingReceipt")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatetoviewlistofpharmacyreturnwithouttracingreceipt() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigateToViewListOfPharmacyReturnWithoutTracingReceipt();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/discountTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerDiscounttotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/wholeSaleValuesSlip")
    public ResponseEntity<List<PharmacySaleReportControllerWholeSaleValuesSlipView>> apiPharmacysalereportcontrollerWholesalevaluesslip() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        List<String1Value6> legacyItems = bean.getWholeSaleValuesSlip();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleReportControllerWholeSaleValuesSlipView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleReportControllerWholeSaleValuesSlipView(String string, double value1, double value2, double value3, double value4, double value5, double value6, double value7) {}

    private static PharmacySaleReportControllerWholeSaleValuesSlipView toPharmacySaleReportControllerWholeSaleValuesSlipView(String1Value6 source) {
        return source == null ? null : new PharmacySaleReportControllerWholeSaleValuesSlipView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4(), source.getValue5(), source.getValue6(), source.getValue7());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/grantCardTotal")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerGrantcardtotal() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCardTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSSlipBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpsslipbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSSlipBC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBill")
    public ResponseEntity<Void> apiPharmacysalereportcontrollerNavigatepharmacyreportbhtissuebill() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        bean.navigatePharmacyReportBhtIssueBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/refTotalWholeSale")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerReftotalwholesale() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefTotalWholeSale());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalBHTIssueRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalbhtissuerv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPSCreditRV")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpscreditrv() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPSCreditRV());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalDisposalQty")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotaldisposalqty() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDisposalQty());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCreditNC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscreditnc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCreditNC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/toDate")
    public ResponseEntity<Date> apiPharmacysalereportcontrollerTodate() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacySaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleReportController/totalPWSCashBC")
    public ResponseEntity<Double> apiPharmacysalereportcontrollerTotalpwscashbc() {
        PharmacySaleReportController bean = pharmacySaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPWSCashBC());
    }
}
