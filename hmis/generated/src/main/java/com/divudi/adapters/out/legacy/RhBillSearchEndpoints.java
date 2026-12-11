package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BillSearch;
import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.entity.Payment;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillSearchEndpoints {

    private final ObjectProvider<BillSearch> billSearchProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhBillSearchEndpoints(ObjectProvider<BillSearch> billSearchProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.billSearchProvider = billSearchProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToViewOpdProfessionalPaymentsDue")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewopdprofessionalpaymentsdue() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewOpdProfessionalPaymentsDue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/billClassType")
    public ResponseEntity<BillClassType> apiBillsearchBillclasstype() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getBillClassType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/cancelCashInBill")
    public ResponseEntity<Void> apiBillsearchCancelcashinbill(@RequestBody String body) {
        BillSearch bean = billSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelCashInBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/creditTotal")
    public ResponseEntity<Double> apiBillsearchCredittotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getCreditTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewOpdProfessionalPaymentsDone")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewopdprofessionalpaymentsdone() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewOpdProfessionalPaymentsDone();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToViewOpdProfessionalPaymentsDoneByUser")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewopdprofessionalpaymentsdonebyuser() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewOpdProfessionalPaymentsDoneByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/recreateModel2")
    public ResponseEntity<Void> apiBillsearchRecreatemodel2() {
        BillSearch bean = billSearchProvider.getObject();
        bean.recreateModel2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/cancelCashOutBill")
    public ResponseEntity<Void> apiBillsearchCancelcashoutbill(@RequestBody String body) {
        BillSearch bean = billSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelCashOutBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToCancelOpdProfessionalPaymentBill")
    public ResponseEntity<Void> apiBillsearchNavigatetocancelopdprofessionalpaymentbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToCancelOpdProfessionalPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewPharmacySettledPreBill")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewpharmacysettledprebill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewPharmacySettledPreBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/creditCardTotal")
    public ResponseEntity<Double> apiBillsearchCreditcardtotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCardTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToManageBillByAtomicBillTypeByBillId")
    public ResponseEntity<Void> apiBillsearchNavigatetomanagebillbyatomicbilltypebybillid(@RequestParam(name = "BillId", required = true) Long BillId) {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToManageBillByAtomicBillTypeByBillId(BillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToReprintOpdProfessionalPaymentBill")
    public ResponseEntity<Void> apiBillsearchNavigatetoreprintopdprofessionalpaymentbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToReprintOpdProfessionalPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/toDate")
    public ResponseEntity<Date> apiBillsearchTodate() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/fromDate")
    public ResponseEntity<Date> apiBillsearchFromdate() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/multiplePaymentsTotal")
    public ResponseEntity<Double> apiBillsearchMultiplepaymentstotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getMultiplePaymentsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToManageCollectingCentreBill")
    public ResponseEntity<Void> apiBillsearchNavigatetomanagecollectingcentrebill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToManageCollectingCentreBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/slipTotal")
    public ResponseEntity<Double> apiBillsearchSliptotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getSlipTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToAdminBillByAtomicBillTypeByBillId")
    public ResponseEntity<Void> apiBillsearchNavigatetoadminbillbyatomicbilltypebybillid(@RequestParam(name = "BillId", required = true) Long BillId) {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToAdminBillByAtomicBillTypeByBillId(BillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewBillByAtomicBillTypeBySelectedId")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewbillbyatomicbilltypebyselectedid() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewBillByAtomicBillTypeBySelectedId();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToCancelExpenseBill")
    public ResponseEntity<Void> apiBillsearchNavigatetocancelexpensebill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToCancelExpenseBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToDirectPurchaseReturn")
    public ResponseEntity<Void> apiBillsearchNavigatetodirectpurchasereturn() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToDirectPurchaseReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/refundAmount")
    public ResponseEntity<Double> apiBillsearchRefundamount() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getRefundAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewBillByAtomicBillTypeByBillId")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewbillbyatomicbilltypebybillid(@RequestParam(name = "BillId", required = true) Long BillId) {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewBillByAtomicBillTypeByBillId(BillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToManageBillByAtomicBillType")
    public ResponseEntity<Void> apiBillsearchNavigatetomanagebillbyatomicbilltype() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToManageBillByAtomicBillType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/recreateModel")
    public ResponseEntity<Void> apiBillsearchRecreatemodel() {
        BillSearch bean = billSearchProvider.getObject();
        bean.recreateModel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToBillPaymentOpdBill")
    public ResponseEntity<Void> apiBillsearchNavigatetobillpaymentopdbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToBillPaymentOpdBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/billType")
    public ResponseEntity<BillType> apiBillsearchBilltype() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/approveCancellation")
    public ResponseEntity<Void> apiBillsearchApprovecancellation() {
        BillSearch bean = billSearchProvider.getObject();
        bean.approveCancellation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToEditPayment")
    public ResponseEntity<Void> apiBillsearchNavigatetoeditpayment() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToEditPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBillsearchPaymentmethod() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToAdminBillByAtomicBillType")
    public ResponseEntity<Void> apiBillsearchNavigatetoadminbillbyatomicbilltype() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToAdminBillByAtomicBillType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewSingleOpdBill")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewsingleopdbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewSingleOpdBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateViewOpdBillByBillTypeAtomic")
    public ResponseEntity<Void> apiBillsearchNavigateviewopdbillbybilltypeatomic() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateViewOpdBillByBillTypeAtomic();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToCcOriginalBillPrint")
    public ResponseEntity<Void> apiBillsearchNavigatetoccoriginalbillprint() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToCcOriginalBillPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/billPayments")
    public ResponseEntity<List<BillSearchBillPaymentsView>> apiBillsearchBillpayments() {
        BillSearch bean = billSearchProvider.getObject();
        List<Payment> legacyItems = bean.getBillPayments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBillSearchBillPaymentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillSearchBillPaymentsView(String comments, double paidValue, PaymentMethod paymentMethod) {}

    private static BillSearchBillPaymentsView toBillSearchBillPaymentsView(Payment source) {
        return source == null ? null : new BillSearchBillPaymentsView(source.getComments(), source.getPaidValue(), source.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/billItemSize")
    public ResponseEntity<Integer> apiBillsearchBillitemsize() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemSize());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToDownloadBillsAndBillItems")
    public ResponseEntity<Void> apiBillsearchNavigatetodownloadbillsandbillitems() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToDownloadBillsAndBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewPo")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewpo(@RequestParam(name = "billId", required = true) Long billId) {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewPo(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/searchKeyword")
    public ResponseEntity<BillSearchSearchKeywordView> apiBillsearchSearchkeyword() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(toBillSearchSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillSearchSearchKeywordView(String bank, String billNo, String netTotal, String number, String toInstitution) {}

    private static BillSearchSearchKeywordView toBillSearchSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new BillSearchSearchKeywordView(source.getBank(), source.getBillNo(), source.getNetTotal(), source.getNumber(), source.getToInstitution());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/cashTotal")
    public ResponseEntity<Double> apiBillsearchCashtotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getCashTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewBillByAtomicBillTypeByBillItemId")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewbillbyatomicbilltypebybillitemid(@RequestParam(name = "BillItemId", required = true) Long BillItemId) {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewBillByAtomicBillTypeByBillItemId(BillItemId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/changeFromInstitutionReason")
    public ResponseEntity<String> apiBillsearchChangefrominstitutionreason() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getChangeFromInstitutionReason());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToPharmacyGrnReturnBillView")
    public ResponseEntity<Void> apiBillsearchNavigatetopharmacygrnreturnbillview() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToPharmacyGrnReturnBillView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/cancelExpenseBill")
    public ResponseEntity<?> apiBillsearchCancelexpensebill(@RequestBody BillSearchCancelExpenseBillRequest body) {
        BillSearch bean = billSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelExpenseBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillSearchCancelExpenseBillRequest(String comment, PaymentMethod paymentMethod) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/patientDepositsTotal")
    public ResponseEntity<Double> apiBillsearchPatientdepositstotal() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getPatientDepositsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToCancelOpdBill")
    public ResponseEntity<Void> apiBillsearchNavigatetocancelopdbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToCancelOpdBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billSearch/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiBillsearchPaymentmethods() {
        BillSearch bean = billSearchProvider.getObject();
        var optionSource = bean.getPaymentMethods();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billSearch/comment")
    public ResponseEntity<String> apiBillsearchComment() {
        BillSearch bean = billSearchProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewBillByAtomicBillType")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewbillbyatomicbilltype() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewBillByAtomicBillType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToCancelIncomeBill")
    public ResponseEntity<Void> apiBillsearchNavigatetocancelincomebill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToCancelIncomeBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/cancelProfessionalPaymentBill")
    public ResponseEntity<?> apiBillsearchCancelprofessionalpaymentbill(@RequestBody BillSearchCancelProfessionalPaymentBillRequest body) {
        BillSearch bean = billSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelProfessionalPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillSearchCancelProfessionalPaymentBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billSearch/navigateToViewOpdBill")
    public ResponseEntity<Void> apiBillsearchNavigatetoviewopdbill() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToViewOpdBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/cancelIncomeBill")
    public ResponseEntity<?> apiBillsearchCancelincomebill(@RequestBody BillSearchCancelIncomeBillRequest body) {
        BillSearch bean = billSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelIncomeBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillSearchCancelIncomeBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billSearch/navigateToDownloadBillsAndBillItems1")
    public ResponseEntity<Void> apiBillsearchNavigatetodownloadbillsandbillitems1() {
        BillSearch bean = billSearchProvider.getObject();
        bean.navigateToDownloadBillsAndBillItems1();
        return ResponseEntity.noContent().build();
    }
}
