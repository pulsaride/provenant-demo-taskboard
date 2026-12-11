package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.SupplierPaymentController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.table.String1Value5;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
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
public class RhSupplierPaymentControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<SupplierPaymentController> supplierPaymentControllerProvider;

    public RhSupplierPaymentControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<SupplierPaymentController> supplierPaymentControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.supplierPaymentControllerProvider = supplierPaymentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSupplierPaymentsDone")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsupplierpaymentsdone(@RequestBody SupplierPaymentControllerFillSupplierPaymentsDoneRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSupplierPaymentsDone();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSupplierPaymentsDoneRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToSettleSupplierPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetosettlesupplierpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToSettleSupplierPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/chequeToDate")
    public ResponseEntity<Date> apiSupplierpaymentcontrollerChequetodate() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChequeToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillUnsettledCreditPharmacyBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillunsettledcreditpharmacybills(@RequestBody SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillUnsettledCreditPharmacyBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentSummaryPurchaseNetTotalValue")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerCurrentsummarypurchasenettotalvalue() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentSummaryPurchaseNetTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSettledCreditPharmacyBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsettledcreditpharmacybills(@RequestBody SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSettledCreditPharmacyBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/supplierPaymentStatusList")
    public ResponseEntity<List<String>> apiSupplierpaymentcontrollerSupplierpaymentstatuslist() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSupplierPaymentStatusList());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/refundAmount")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerRefundamount() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillUnsettledCreditBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillunsettledcreditbills(@RequestBody SupplierPaymentControllerFillUnsettledCreditBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillUnsettledCreditBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillUnsettledCreditBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillUnsettledCreditPharmacyReturnBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillunsettledcreditpharmacyreturnbills(@RequestBody SupplierPaymentControllerFillUnsettledCreditPharmacyReturnBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillUnsettledCreditPharmacyReturnBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillUnsettledCreditPharmacyReturnBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToGRNPaymentDoneSearch")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetogrnpaymentdonesearch() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToGRNPaymentDoneSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/supplierPaymentController/fillPharmacyDue")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillpharmacydue(@RequestBody SupplierPaymentControllerFillPharmacyDueRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillPharmacyDue();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillPharmacyDueRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/approvePayment")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerApprovepayment(@RequestBody SupplierPaymentControllerApprovePaymentRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.getBill().setPaymentApprovalComments(body.billPaymentApprovalComments());
        bean.approvePayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerApprovePaymentRequest(String billPaymentApprovalComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToByDealer")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetobydealer() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToByDealer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToSupplierPaymentDoneSearch")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetosupplierpaymentdonesearch() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToSupplierPaymentDoneSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentSummaryPurchaseTotalValue")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerCurrentsummarypurchasetotalvalue() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentSummaryPurchaseTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentTotalPaymentToSettleValue")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerCurrenttotalpaymenttosettlevalue() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentTotalPaymentToSettleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillUnsettledCreditStoreBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillunsettledcreditstorebills(@RequestBody SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillUnsettledCreditStoreBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToDealerDueByAge")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerduebyage() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerDueByAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToDealerDuehalfPaymentsSearch")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerduehalfpaymentssearch() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerDuehalfPaymentsSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToDealerDoneSearch")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerdonesearch() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerDoneSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/supplierPaymentController/navigateToDealerPaymentBillById")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerpaymentbillbyid(@RequestParam(name = "billId", required = true) Long billId) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerPaymentBillById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToGenerateSupplierReturnPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetogeneratesupplierreturnpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToGenerateSupplierReturnPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/supplierPaymentController/acPayeeOnly")
    public ResponseEntity<Boolean> apiSupplierpaymentcontrollerAcpayeeonly() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAcPayeeOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillStoreDueAge")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillstoredueage() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.fillStoreDueAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/completeApprovedAndSettledSupplierPayment")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerCompleteapprovedandsettledsupplierpayment(@RequestBody SupplierPaymentControllerCompleteApprovedAndSettledSupplierPaymentRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.currentPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setPaymentCompletionComments(body.currentPaymentCompletionComments());
        bean.getCurrent().setPaymentMethod(body.currentPaymentMethod());
        bean.completeApprovedAndSettledSupplierPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerCompleteApprovedAndSettledSupplierPaymentRequest(String currentPaymentCompletionComments, PaymentMethod currentPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/paidAmount")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerPaidamount() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentSummeryBillItems")
    public ResponseEntity<List<SupplierPaymentControllerCurrentSummeryBillItemsView>> apiSupplierpaymentcontrollerCurrentsummerybillitems() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getCurrentSummeryBillItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSupplierPaymentControllerCurrentSummeryBillItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SupplierPaymentControllerCurrentSummeryBillItemsView(SupplierPaymentControllerCurrentSummeryBillItemsItemView item, SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView pharmaceuticalBillItem) {}

    private static SupplierPaymentControllerCurrentSummeryBillItemsView toSupplierPaymentControllerCurrentSummeryBillItemsView(BillItem source) {
        return source == null ? null : new SupplierPaymentControllerCurrentSummeryBillItemsView(source.getItem() == null ? null : toSupplierPaymentControllerCurrentSummeryBillItemsItemView(source.getItem()), source.getPharmaceuticalBillItem() == null ? null : toSupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView(source.getPharmaceuticalBillItem()));
    }

    public record SupplierPaymentControllerCurrentSummeryBillItemsItemView(String code, String name) {}

    private static SupplierPaymentControllerCurrentSummeryBillItemsItemView toSupplierPaymentControllerCurrentSummeryBillItemsItemView(Item source) {
        return source == null ? null : new SupplierPaymentControllerCurrentSummeryBillItemsItemView(source.getCode(), source.getName());
    }

    public record SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView(String doe, double freeQty, double freeQtyInUnit, double purchaseRate, double qty, double qtyInUnit, double retailRate, String stringValue) {}

    private static SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView toSupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView(PharmaceuticalBillItem source) {
        return source == null ? null : new SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getFreeQty(), source.getFreeQtyInUnit(), source.getPurchaseRate(), source.getQty(), source.getQtyInUnit(), source.getRetailRate(), source.getStringValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSupplierPaymentsToSettle")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsupplierpaymentstosettle(@RequestBody SupplierPaymentControllerFillSupplierPaymentsToSettleRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSupplierPaymentsToSettle();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSupplierPaymentsToSettleRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/completePayment")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerCompletepayment(@RequestBody SupplierPaymentControllerCompletePaymentRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.getBill().setPaymentCompletionComments(body.billPaymentCompletionComments());
        bean.completePayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerCompletePaymentRequest(String billPaymentCompletionComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/settleApproveSupplierPayment")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerSettleapprovesupplierpayment(@RequestBody SupplierPaymentControllerSettleApproveSupplierPaymentRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.getCurrent().setPaymentApprovalComments(body.currentPaymentApprovalComments());
        bean.settleApproveSupplierPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerSettleApproveSupplierPaymentRequest(String currentPaymentApprovalComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentSummaryPurchaseReturnTotalValue")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerCurrentsummarypurchasereturntotalvalue() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentSummaryPurchaseReturnTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/dealorCreditAge")
    public ResponseEntity<List<SupplierPaymentControllerDealorCreditAgeView>> apiSupplierpaymentcontrollerDealorcreditage() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        List<String1Value5> legacyItems = bean.getDealorCreditAge();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSupplierPaymentControllerDealorCreditAgeView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SupplierPaymentControllerDealorCreditAgeView(String string, double value1, double value2, double value3, double value4) {}

    private static SupplierPaymentControllerDealorCreditAgeView toSupplierPaymentControllerDealorCreditAgeView(String1Value5 source) {
        return source == null ? null : new SupplierPaymentControllerDealorCreditAgeView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/chequeNo")
    public ResponseEntity<String> apiSupplierpaymentcontrollerChequeno() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChequeNo());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToDealerDueSearchPharmacy")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerduesearchpharmacy() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerDueSearchPharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSupplierPaymentsToApprove")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsupplierpaymentstoapprove(@RequestBody SupplierPaymentControllerFillSupplierPaymentsToApproveRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSupplierPaymentsToApprove();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSupplierPaymentsToApproveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/supplierPaymentController/navigateToDealerPaymentIndex")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerpaymentindex() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerPaymentIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/chequeFromDate")
    public ResponseEntity<Date> apiSupplierpaymentcontrollerChequefromdate() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChequeFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToGenerateSupplierPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetogeneratesupplierpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToGenerateSupplierPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToByBill")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetobybill() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToListAllGrns")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetolistallgrns() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToListAllGrns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSettledCreditBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsettledcreditbills(@RequestBody SupplierPaymentControllerFillSettledCreditBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSettledCreditBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSettledCreditBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/currentTotalPaymentSettledValue")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerCurrenttotalpaymentsettledvalue() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentTotalPaymentSettledValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/supplierPaymentStatus")
    public ResponseEntity<String> apiSupplierpaymentcontrollerSupplierpaymentstatus() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSupplierPaymentStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToApproveSupplierPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetoapprovesupplierpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToApproveSupplierPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillPharmacyStoreDueAge")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillpharmacystoredueage() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.fillPharmacyStoreDueAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillApprovedSupplierPaymentsToComplete")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillapprovedsupplierpaymentstocomplete(@RequestBody SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillApprovedSupplierPaymentsToComplete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToStartSupplierPaymentOfSelectedBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetostartsupplierpaymentofselectedbills(@RequestBody SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.navigateToStartSupplierPaymentOfSelectedBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToCompleteSupplierPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetocompletesupplierpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToCompleteSupplierPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToGRNPaymentApprovePharmacy")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetogrnpaymentapprovepharmacy() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToGRNPaymentApprovePharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/netTotal")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerNettotal() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/balance")
    public ResponseEntity<Double> apiSupplierpaymentcontrollerBalance() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/toDate")
    public ResponseEntity<Date> apiSupplierpaymentcontrollerTodate() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillAllCreditBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillallcreditbills(@RequestBody SupplierPaymentControllerFillAllCreditBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillAllCreditBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillAllCreditBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/supplierPaymentController/fromDate")
    public ResponseEntity<Date> apiSupplierpaymentcontrollerFromdate() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToGRNPaymentApprove")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetogrnpaymentapprove() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToGRNPaymentApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToPrepareSupplierPaymentForAllSelectedBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetopreparesupplierpaymentforallselectedbills(@RequestBody SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.navigateToPrepareSupplierPaymentForAllSelectedBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillPharmacyDueAge")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillpharmacydueage() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.fillPharmacyDueAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/fillSettledCreditStoreBills")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerFillsettledcreditstorebills(@RequestBody SupplierPaymentControllerFillSettledCreditStoreBillsRequest body) {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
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
        bean.fillSettledCreditStoreBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SupplierPaymentControllerFillSettledCreditStoreBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToViewSupplierPayments")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetoviewsupplierpayments() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToViewSupplierPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SupplierPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/supplierPaymentController/navigateToDealerDueSearch")
    public ResponseEntity<Void> apiSupplierpaymentcontrollerNavigatetodealerduesearch() {
        SupplierPaymentController bean = supplierPaymentControllerProvider.getObject();
        bean.navigateToDealerDueSearch();
        return ResponseEntity.noContent().build();
    }
}
