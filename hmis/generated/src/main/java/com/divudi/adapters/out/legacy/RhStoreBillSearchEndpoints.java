package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.store.StoreBillSearch;
import com.divudi.core.data.PaymentMethod;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreBillSearchEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<StoreBillSearch> storeBillSearchProvider;

    public RhStoreBillSearchEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<StoreBillSearch> storeBillSearchProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.storeBillSearchProvider = storeBillSearchProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/storeRetailCancelBillWithStockBhtIssue")
    public ResponseEntity<Void> apiStorebillsearchStoreretailcancelbillwithstockbhtissue(@RequestBody StoreBillSearchStoreRetailCancelBillWithStockBhtIssueRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.storeRetailCancelBillWithStockBhtIssue();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchStoreRetailCancelBillWithStockBhtIssueRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyGrnCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacygrncancel(@RequestBody StoreBillSearchPharmacyGrnCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
        bean.pharmacyGrnCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyGrnCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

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

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/markAsChecked")
    public ResponseEntity<Void> apiStorebillsearchMarkaschecked() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.markAsChecked();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/makeNull")
    public ResponseEntity<Void> apiStorebillsearchMakenull() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyTransferIssueCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacytransferissuecancel(@RequestBody StoreBillSearchPharmacyTransferIssueCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
        bean.pharmacyTransferIssueCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyTransferIssueCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyReturnBhtCancel")
    public ResponseEntity<Void> apiStorebillsearchPharmacyreturnbhtcancel(@RequestBody StoreBillSearchPharmacyReturnBhtCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.pharmacyReturnBhtCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyReturnBhtCancelRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeBillSearch/calBillItemsTotal")
    public ResponseEntity<Void> apiStorebillsearchCalbillitemstotal() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.calBillItemsTotal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyPoCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacypocancel(@RequestBody StoreBillSearchPharmacyPoCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
        bean.pharmacyPoCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyPoCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyGrnReturnCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacygrnreturncancel(@RequestBody StoreBillSearchPharmacyGrnReturnCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
    public record StoreBillSearchPharmacyGrnReturnCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/navigateToCancelStoreReturnDirectIssueToInpatients")
    public ResponseEntity<Void> apiStorebillsearchNavigatetocancelstorereturndirectissuetoinpatients() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.navigateToCancelStoreReturnDirectIssueToInpatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyTransferReceiveCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacytransferreceivecancel(@RequestBody StoreBillSearchPharmacyTransferReceiveCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
        bean.pharmacyTransferReceiveCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyTransferReceiveCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/viewBill")
    public ResponseEntity<Void> apiStorebillsearchViewbill() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.viewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/unitCancell")
    public ResponseEntity<Void> apiStorebillsearchUnitcancell(@RequestBody StoreBillSearchUnitCancellRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.getBill().setComments(body.billComments());
        bean.unitCancell();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchUnitCancellRequest(String billComments) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/navigateToCancelStoreDirectIssueToInpatients")
    public ResponseEntity<Void> apiStorebillsearchNavigatetocancelstoredirectissuetoinpatients() {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
        bean.navigateToCancelStoreDirectIssueToInpatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeBillSearch/pharmacyPurchaseCancel")
    public ResponseEntity<?> apiStorebillsearchPharmacypurchasecancel(@RequestBody StoreBillSearchPharmacyPurchaseCancelRequest body) {
        StoreBillSearch bean = storeBillSearchProvider.getObject();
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
        bean.pharmacyPurchaseCancel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreBillSearchPharmacyPurchaseCancelRequest(String billComments, PaymentMethod billPaymentMethod) {}
}
