package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyBillSearch;
import com.divudi.core.data.PaymentMethod;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.text.ParseException;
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
public class RhPharmacyBillSearchEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<PharmacyBillSearch> pharmacyBillSearchProvider;

    public RhPharmacyBillSearchEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<PharmacyBillSearch> pharmacyBillSearchProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.pharmacyBillSearchProvider = pharmacyBillSearchProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/cancelPharmacyRequestIssueToBht")
    public ResponseEntity<Void> apiPharmacybillsearchCancelpharmacyrequestissuetobht() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.cancelPharmacyRequestIssueToBht();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/editInwardPharmacyRequestBill")
    public ResponseEntity<Void> apiPharmacybillsearchEditinwardpharmacyrequestbill(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.editInwardPharmacyRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToDirectPurchaseBillFromId")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetodirectpurchasebillfromid(@RequestParam(name = "id", required = true) Long id) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToDirectPurchaseBillFromId(id);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/reprintBhtIssuePosPaper")
    public ResponseEntity<Boolean> apiPharmacybillsearchReprintbhtissuepospaper() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.isReprintBhtIssuePosPaper());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToViewPharmacyTransferIssueById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoviewpharmacytransferissuebyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToViewPharmacyTransferIssueById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyTransferIssueCancel")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacytransferissuecancel(@RequestBody PharmacyBillSearchPharmacyTransferIssueCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyTransferIssueCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyTransferIssueCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrder")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacypurchaseorder() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyPurchaseOrder();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateBackFromInwardPharmacyRequestReprint")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatebackfrominwardpharmacyrequestreprint(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.navigateBackFromInwardPharmacyRequestReprint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToEditSavedDirectPurchase")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoeditsaveddirectpurchase() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToEditSavedDirectPurchase();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/toggleShowAllBillFormats")
    public ResponseEntity<Void> apiPharmacybillsearchToggleshowallbillformats() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.toggleShowAllBillFormats();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintInpatientIssueForRequestsById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintinpatientissueforrequestsbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintInpatientIssueForRequestsById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyPurchaseCancel")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacypurchasecancel(@RequestBody PharmacyBillSearchPharmacyPurchaseCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyPurchaseCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyPurchaseCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyGrnCancel")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacygrncancel(@RequestBody PharmacyBillSearchPharmacyGrnCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyGrnCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyGrnCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyTransferIssueInpatientCancel")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacytransferissueinpatientcancel(@RequestBody PharmacyBillSearchPharmacyTransferIssueInpatientCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyTransferIssueInpatientCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyTransferIssueInpatientCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/markInwardPharmacyRequestComplete")
    public ResponseEntity<Void> apiPharmacybillsearchMarkinwardpharmacyrequestcomplete(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.markInwardPharmacyRequestComplete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/sendPurchaseOrderEmail")
    public ResponseEntity<Void> apiPharmacybillsearchSendpurchaseorderemail(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendPurchaseOrderEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyReturnCashCancel")
    public ResponseEntity<?> apiPharmacybillsearchPharmacyreturncashcancel(@RequestBody PharmacyBillSearchPharmacyReturnCashCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setComments(body.billComments());
        bean.setPaymentMethod(body.paymentMethod());
        bean.pharmacyReturnCashCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyReturnCashCancelRequest(String billComments, PaymentMethod paymentMethod) {}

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

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/markAsChecked")
    public ResponseEntity<Void> apiPharmacybillsearchMarkaschecked() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.markAsChecked();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToEditSavedGrnCostingNative")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoeditsavedgrncostingnative() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToEditSavedGrnCostingNative();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToTransferReceiveReprintById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetotransferreceivereprintbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToTransferReceiveReprintById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/importBill")
    public ResponseEntity<Void> apiPharmacybillsearchImportbill() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.importBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/reprintBhtIssueFiveFivePaper")
    public ResponseEntity<Boolean> apiPharmacybillsearchReprintbhtissuefivefivepaper() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.isReprintBhtIssueFiveFivePaper());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/cancelInwardPharmacyRequestBill")
    public ResponseEntity<Void> apiPharmacybillsearchCancelinwardpharmacyrequestbill(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelInwardPharmacyRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/cancelPharmacyTransferRequestBill")
    public ResponseEntity<Void> apiPharmacybillsearchCancelpharmacytransferrequestbill(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelPharmacyTransferRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToReturnItemsOnly")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreturnitemsonly() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReturnItemsOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToViewPharmacyTransferRequestById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoviewpharmacytransferrequestbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToViewPharmacyTransferRequestById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyRetailCancelBillWithStock")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacyretailcancelbillwithstock(@RequestBody PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest body) throws ParseException {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForPharmacyBillCancellations();
            if (body.paymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getBill().setComments(body.billComments());
        bean.setPaymentMethod(body.paymentMethod());
        bean.pharmacyRetailCancelBillWithStock();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest(String billComments, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToPharmacyGrnReprint")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetopharmacygrnreprint() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToPharmacyGrnReprint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToEditSavedGrn")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoeditsavedgrn() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToEditSavedGrn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToPharmacyGrnReturnReprintById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetopharmacygrnreturnreprintbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToPharmacyGrnReturnReprintById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrderFromDto")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacypurchaseorderfromdto() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyPurchaseOrderFromDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyOrderRequestById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacyorderrequestbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyOrderRequestById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/prepareEmailDialog")
    public ResponseEntity<Void> apiPharmacybillsearchPrepareemaildialog() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.prepareEmailDialog();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/cancelPoBill")
    public ResponseEntity<Void> apiPharmacybillsearchCancelpobill(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelPoBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/viewBill")
    public ResponseEntity<Void> apiPharmacybillsearchViewbill() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.viewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToCancelPharmacyDirectIssueToInpatients")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetocancelpharmacydirectissuetoinpatients() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToCancelPharmacyDirectIssueToInpatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyReturnBhtCancel")
    public ResponseEntity<Void> apiPharmacybillsearchPharmacyreturnbhtcancel(@RequestBody PharmacyBillSearchPharmacyReturnBhtCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyReturnBhtCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyReturnBhtCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/comment")
    public ResponseEntity<String> apiPharmacybillsearchComment() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToSearchSalePreBill")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetosearchsaleprebill() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToSearchSalePreBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/markAsUnChecked")
    public ResponseEntity<Void> apiPharmacybillsearchMarkasunchecked() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.markAsUnChecked();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToPurchaseById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetopurchasebyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToPurchaseById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyTransferReceiveById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacytransferreceivebyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyTransferReceiveById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueByIdWithParam")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacytransferissuebyidwithparam(@RequestParam(name = "paramBillId", required = true) Long paramBillId) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyTransferIssueByIdWithParam(paramBillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/editBill")
    public ResponseEntity<Void> apiPharmacybillsearchEditbill() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.editBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyRetailCancelBill")
    public ResponseEntity<?> apiPharmacybillsearchPharmacyretailcancelbill(@RequestBody PharmacyBillSearchPharmacyRetailCancelBillRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setComments(body.billComments());
        bean.setPaymentMethod(body.paymentMethod());
        bean.pharmacyRetailCancelBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyRetailCancelBillRequest(String billComments, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssue")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacytransferissue() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyTransferIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyPoRequestCancel")
    public ResponseEntity<?> apiPharmacybillsearchPharmacyporequestcancel(@RequestBody PharmacyBillSearchPharmacyPoRequestCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.billPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.billPaymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setComments(body.billComments());
        bean.getBill().setPaymentMethod(body.billPaymentMethod());
        bean.pharmacyPoRequestCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyPoRequestCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacybillsearchPaymentmethod() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToImportBillsFromJson")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoimportbillsfromjson() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToImportBillsFromJson();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToCancelPharmacyRetailSale")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetocancelpharmacyretailsale() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToCancelPharmacyRetailSale();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/emailRecipient")
    public ResponseEntity<String> apiPharmacybillsearchEmailrecipient() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyBillSearch/printBhtIssueBillWithRate")
    public ResponseEntity<Boolean> apiPharmacybillsearchPrintbhtissuebillwithrate() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.isPrintBhtIssueBillWithRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacytransferissuebyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyTransferIssueById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigatePharmacyReprintRetailBill")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatepharmacyreprintretailbill() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigatePharmacyReprintRetailBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToDirectPurchaseReturnById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetodirectpurchasereturnbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToDirectPurchaseReturnById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/pharmacyGrnReturnCancel")
    public ResponseEntity<?> apiPharmacybillsearchPharmacygrnreturncancel(@RequestBody PharmacyBillSearchPharmacyGrnReturnCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.billPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.billPaymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setComments(body.billComments());
        bean.getBill().setPaymentMethod(body.billPaymentMethod());
        bean.pharmacyGrnReturnCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyGrnReturnCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/recreateModel")
    public ResponseEntity<Void> apiPharmacybillsearchRecreatemodel() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.recreateModel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyPoCancel")
    public ResponseEntity<?> apiPharmacybillsearchPharmacypocancel(@RequestBody PharmacyBillSearchPharmacyPoCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.billPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.billPaymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setPaymentMethod(body.billPaymentMethod());
        bean.setComment(body.comment());
        bean.pharmacyPoCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyPoCancelRequest(PaymentMethod billPaymentMethod, String comment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReprintPharmacyWholeSaleById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreprintpharmacywholesalebyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReprintPharmacyWholeSaleById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToPharmacyPurchaseReprintById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetopharmacypurchasereprintbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToPharmacyPurchaseReprintById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToPharmacyReturnWithoutTraisingById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetopharmacyreturnwithouttraisingbyid() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToPharmacyReturnWithoutTraisingById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/makeNull")
    public ResponseEntity<Void> apiPharmacybillsearchMakenull() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/navigateToReturnGoodsAndPayment")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreturngoodsandpayment() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReturnGoodsAndPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/cancelBill")
    public ResponseEntity<Void> apiPharmacybillsearchCancelbill(@RequestBody String body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToReversePharmacyDirectIssueToInpatientsById")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoreversepharmacydirectissuetoinpatientsbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToReversePharmacyDirectIssueToInpatientsById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/clearResultView")
    public ResponseEntity<Void> apiPharmacybillsearchClearresultview() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.clearResultView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyBillSearch/navigateToViewPharmacyGrn")
    public ResponseEntity<Void> apiPharmacybillsearchNavigatetoviewpharmacygrn() {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        bean.navigateToViewPharmacyGrn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyBillSearch/pharmacyReturnPreCancel")
    public ResponseEntity<?> apiPharmacybillsearchPharmacyreturnprecancel(@RequestBody PharmacyBillSearchPharmacyReturnPreCancelRequest body) {
        PharmacyBillSearch bean = pharmacyBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getBill().setComments(body.billComments());
        bean.setPaymentMethod(body.paymentMethod());
        bean.pharmacyReturnPreCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyBillSearchPharmacyReturnPreCancelRequest(String billComments, PaymentMethod paymentMethod) {}
}
