package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtSummeryFinalizedController;
import com.divudi.adapters.out.legacy.bean.inward.BhtSummeryFinalizedController.ChargeTypeTotal;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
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
public class RhBhtSummeryFinalizedControllerEndpoints {

    private final ObjectProvider<BhtSummeryFinalizedController> bhtSummeryFinalizedControllerProvider;

    public RhBhtSummeryFinalizedControllerEndpoints(ObjectProvider<BhtSummeryFinalizedController> bhtSummeryFinalizedControllerProvider) {
        this.bhtSummeryFinalizedControllerProvider = bhtSummeryFinalizedControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCorrectionPharmacy")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcorrectionpharmacy() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCorrectionPharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/restFeeType")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerRestfeetype() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.restFeeType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/finalBillNetTotal")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerFinalbillnettotal() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalBillNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemNetValue")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemnetvalue() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalMed")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotalmed() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalMed());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryFinalizedController/createTablesFinalized")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerCreatetablesfinalized() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.createTablesFinalized();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/dateBasis")
    public ResponseEntity<String> apiBhtsummeryfinalizedcontrollerDatebasis() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemGross")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemgross() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryFinalizedController/processBillItems")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerProcessbillitems() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.processBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemMargin")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemmargin() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billFeeGross")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillfeegross() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillFeeGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/creditPayment")
    public ResponseEntity<List<BhtSummeryFinalizedControllerCreditPaymentView>> apiBhtsummeryfinalizedcontrollerCreditpayment() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getCreditPayment();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBhtSummeryFinalizedControllerCreditPaymentView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryFinalizedControllerCreditPaymentView(BhtSummeryFinalizedControllerCreditPaymentBillView bill, String createdAt, double netValue) {}

    private static BhtSummeryFinalizedControllerCreditPaymentView toBhtSummeryFinalizedControllerCreditPaymentView(BillItem source) {
        return source == null ? null : new BhtSummeryFinalizedControllerCreditPaymentView(source.getBill() == null ? null : toBhtSummeryFinalizedControllerCreditPaymentBillView(source.getBill()), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getNetValue());
    }

    public record BhtSummeryFinalizedControllerCreditPaymentBillView(String deptId) {}

    private static BhtSummeryFinalizedControllerCreditPaymentBillView toBhtSummeryFinalizedControllerCreditPaymentBillView(Bill source) {
        return source == null ? null : new BhtSummeryFinalizedControllerCreditPaymentBillView(source.getDeptId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/chargeTypeTotals")
    public ResponseEntity<List<BhtSummeryFinalizedControllerChargeTypeTotalsView>> apiBhtsummeryfinalizedcontrollerChargetypetotals() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        List<ChargeTypeTotal> legacyItems = bean.getChargeTypeTotals();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBhtSummeryFinalizedControllerChargeTypeTotalsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryFinalizedControllerChargeTypeTotalsView(String heading, double total) {}

    private static BhtSummeryFinalizedControllerChargeTypeTotalsView toBhtSummeryFinalizedControllerChargeTypeTotalsView(ChargeTypeTotal source) {
        return source == null ? null : new BhtSummeryFinalizedControllerChargeTypeTotalsView(source.getHeading(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/inwardChargeType")
    public ResponseEntity<InwardChargeType> apiBhtsummeryfinalizedcontrollerInwardchargetype() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInwardChargeType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalNet")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotalnet() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNet());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/patientPaidAmount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerPatientpaidamount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientPaidAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalDiscount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotaldiscount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/finalBillDiscount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerFinalbilldiscount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalBillDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/createBhtBillFinalized")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerCreatebhtbillfinalized() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.createBhtBillFinalized();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalDoc")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotaldoc() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDoc());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemDiscount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemdiscount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalRoom")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotalroom() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRoom());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCorrecion")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcorrecion() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCorrecion();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCorrection2")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcorrection2() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCorrection2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/creditCompanyPaymentTotal")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerCreditcompanypaymenttotal() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyPaymentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCheck2")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcheck2() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCheck2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemGrossPharmacy")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemgrosspharmacy() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemGrossPharmacy());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billFeeDiscount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillfeediscount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillFeeDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryFinalizedController/makeNull")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerMakenull() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCheck")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcheck() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCheck();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/creditCompanyCommittedPaidTotal")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerCreditcompanycommittedpaidtotal() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyCommittedPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalVat")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotalvat() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVat());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/bill")
    public ResponseEntity<BhtSummeryFinalizedControllerBillView> apiBhtsummeryfinalizedcontrollerBill() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(toBhtSummeryFinalizedControllerBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryFinalizedControllerBillView(List<BhtSummeryFinalizedControllerBillBillItemsView> billItems, double discount, double grantTotal, double netTotal) {}

    private static BhtSummeryFinalizedControllerBillView toBhtSummeryFinalizedControllerBillView(Bill source) {
        return source == null ? null : new BhtSummeryFinalizedControllerBillView(source.getBillItems() == null ? null : source.getBillItems().stream().map(item -> toBhtSummeryFinalizedControllerBillBillItemsView(item)).toList(), source.getDiscount(), source.getGrantTotal(), source.getNetTotal());
    }

    public record BhtSummeryFinalizedControllerBillBillItemsView(double discount, double grossValue, InwardChargeType inwardChargeType, double netValue) {}

    private static BhtSummeryFinalizedControllerBillBillItemsView toBhtSummeryFinalizedControllerBillBillItemsView(BillItem source) {
        return source == null ? null : new BhtSummeryFinalizedControllerBillBillItemsView(source.getDiscount(), source.getGrossValue(), source.getInwardChargeType(), source.getNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/paidbyPatientTotalValue")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerPaidbypatienttotalvalue() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidbyPatientTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBhtsummeryfinalizedcontrollerPaymentmethod() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryFinalizedController/selectLitener")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerSelectlitener() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.selectLitener();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/toDate")
    public ResponseEntity<Date> apiBhtsummeryfinalizedcontrollerTodate() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryFinalizedController/errorCorrectionService")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerErrorcorrectionservice() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.errorCorrectionService();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billFeeMargin")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillfeemargin() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillFeeMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/paidbyPatientBillList")
    public ResponseEntity<List<BhtSummeryFinalizedControllerPaidbyPatientBillListView>> apiBhtsummeryfinalizedcontrollerPaidbypatientbilllist() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        List<Bill> legacyItems = bean.getPaidbyPatientBillList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBhtSummeryFinalizedControllerPaidbyPatientBillListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryFinalizedControllerPaidbyPatientBillListView(String deptId, double netTotal) {}

    private static BhtSummeryFinalizedControllerPaidbyPatientBillListView toBhtSummeryFinalizedControllerPaidbyPatientBillListView(Bill source) {
        return source == null ? null : new BhtSummeryFinalizedControllerPaidbyPatientBillListView(source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryFinalizedController/processBillItems2")
    public ResponseEntity<Void> apiBhtsummeryfinalizedcontrollerProcessbillitems2() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        bean.processBillItems2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/creditCompanyCommittedTotal")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerCreditcompanycommittedtotal() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyCommittedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/totalHos")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerTotalhos() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHos());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/fromDate")
    public ResponseEntity<Date> apiBhtsummeryfinalizedcontrollerFromdate() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemMarginPharmacy")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemmarginpharmacy() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemMarginPharmacy());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billFeeNetValue")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillfeenetvalue() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillFeeNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/billItemDiscountPharmacy")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerBillitemdiscountpharmacy() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemDiscountPharmacy());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryFinalizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryFinalizedController/ccPaidAmount")
    public ResponseEntity<Double> apiBhtsummeryfinalizedcontrollerCcpaidamount() {
        BhtSummeryFinalizedController bean = bhtSummeryFinalizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcPaidAmount());
    }
}
