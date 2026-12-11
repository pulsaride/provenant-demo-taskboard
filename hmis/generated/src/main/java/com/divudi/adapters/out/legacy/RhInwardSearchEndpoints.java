package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.inward.InwardPaymentController;
import com.divudi.adapters.out.legacy.bean.inward.InwardSearch;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhInwardSearchEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<InwardPaymentController> inwardPaymentControllerProvider;
    private final ObjectProvider<InwardSearch> inwardSearchProvider;
    private final ApplicationGates gates;

    public RhInwardSearchEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<InwardPaymentController> inwardPaymentControllerProvider, ObjectProvider<InwardSearch> inwardSearchProvider, ApplicationGates gates) {
        this.enumControllerProvider = enumControllerProvider;
        this.inwardPaymentControllerProvider = inwardPaymentControllerProvider;
        this.inwardSearchProvider = inwardSearchProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSearch/comment")
    public ResponseEntity<String> apiInwardsearchComment() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/navigateToManageFinalBills")
    public ResponseEntity<Void> apiInwardsearchNavigatetomanagefinalbills() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateToManageFinalBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/markAsUnChecked")
    public ResponseEntity<Void> apiInwardsearchMarkasunchecked() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.markAsUnChecked();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelSurgeryBill")
    public ResponseEntity<Void> apiInwardsearchCancelsurgerybill() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.cancelSurgeryBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/cancelInwardDepositBill")
    public ResponseEntity<?> apiInwardsearchCancelinwarddepositbill(@RequestBody InwardSearchCancelInwardDepositBillRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        {
            var allowedOptions = bean.getInwardDepositCancelationPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: cancelDepositPaymentForm:cmbPs)
        if (body.paymentMethod() == null) { UiEffects.current().invalid("cancelDepositPaymentForm:cmbPs", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelInwardDepositBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelInwardDepositBillRequest(String comment, PaymentMethod paymentMethod) {}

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

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/cancelDepositBillPayment")
    public ResponseEntity<?> apiInwardsearchCanceldepositbillpayment(@RequestBody InwardSearchCancelDepositBillPaymentRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        {
            var allowedOptions = bean.getInwardDepositCancelationPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: cancelDepositPaymentForm:cmbPs)
        if (body.paymentMethod() == null) { UiEffects.current().invalid("cancelDepositPaymentForm:cmbPs", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelDepositBillPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelDepositBillPaymentRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/showZeroInwardChargeCategoryTypes")
    public ResponseEntity<Boolean> apiInwardsearchShowzeroinwardchargecategorytypes() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.isShowZeroInwardChargeCategoryTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/navigateToDepositBillCancellation")
    public ResponseEntity<Void> apiInwardsearchNavigatetodepositbillcancellation() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateToDepositBillCancellation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSearch/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardsearchPaymentmethod() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/showOrginalBill")
    public ResponseEntity<Boolean> apiInwardsearchShoworginalbill() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.isShowOrginalBill());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/cancelBillRefund")
    public ResponseEntity<?> apiInwardsearchCancelbillrefund(@RequestBody InwardSearchCancelBillRefundRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        InwardPaymentController inwardPaymentControllerBean = inwardPaymentControllerProvider.getObject();
        {
            var allowedOptions = inwardPaymentControllerBean.getPaymentMethods();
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
        bean.cancelBillRefund();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelBillRefundRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelProvisionalBillPayment")
    public ResponseEntity<Void> apiInwardsearchCancelprovisionalbillpayment(@RequestBody InwardSearchCancelProvisionalBillPaymentRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.setComment(body.comment());
        bean.setExpectedBillId(body.expectedBillId());
        bean.cancelProvisionalBillPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelProvisionalBillPaymentRequest(String comment, String expectedBillId) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/navigateDoctorPayment")
    public ResponseEntity<Void> apiInwardsearchNavigatedoctorpayment() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateDoctorPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/emailBody")
    public ResponseEntity<String> apiInwardsearchEmailbody() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.getEmailBody());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelFinalBillPayment")
    public ResponseEntity<Void> apiInwardsearchCancelfinalbillpayment(@RequestBody InwardSearchCancelFinalBillPaymentRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.setComment(body.comment());
        bean.setExpectedBillId(body.expectedBillId());
        bean.cancelFinalBillPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelFinalBillPaymentRequest(String comment, String expectedBillId) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/navigateMakeDeposit")
    public ResponseEntity<Void> apiInwardsearchNavigatemakedeposit() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateMakeDeposit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/navigateToProvisionalBillForAdmission")
    public ResponseEntity<Void> apiInwardsearchNavigatetoprovisionalbillforadmission() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateToProvisionalBillForAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/markAsChecked")
    public ResponseEntity<Void> apiInwardsearchMarkaschecked() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.markAsChecked();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelTheatreProfessionalFeeBill")
    public ResponseEntity<Void> apiInwardsearchCanceltheatreprofessionalfeebill(@RequestBody String body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelTheatreProfessionalFeeBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/refreshFinalBillBackwordReferenceBills")
    public ResponseEntity<Void> apiInwardsearchRefreshfinalbillbackwordreferencebills() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.refreshFinalBillBackwordReferenceBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelPaymentBill")
    public ResponseEntity<?> apiInwardsearchCancelpaymentbill(@RequestBody InwardSearchCancelPaymentBillRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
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
        bean.cancelPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelPaymentBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/cancelBillPayment")
    public ResponseEntity<?> apiInwardsearchCancelbillpayment(@RequestBody InwardSearchCancelBillPaymentRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        InwardPaymentController inwardPaymentControllerBean = inwardPaymentControllerProvider.getObject();
        {
            var allowedOptions = inwardPaymentControllerBean.getPaymentMethods();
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
        bean.cancelBillPayment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelBillPaymentRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/emailRecipient")
    public ResponseEntity<String> apiInwardsearchEmailrecipient() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/inwardSearch/expectedBillId -> com.divudi.bean.inward.InwardSearch.getExpectedBillId)
    @GetMapping("/api/inwardSearch/expectedBillId")
    public ResponseEntity<?> apiInwardsearchExpectedbillid() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/inwardSearch/expectedBillId (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/navigateToFinalBillForAdmission")
    public ResponseEntity<Void> apiInwardsearchNavigatetofinalbillforadmission() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateToFinalBillForAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/emailSubject")
    public ResponseEntity<String> apiInwardsearchEmailsubject() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.getEmailSubject());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/navigateToCancelInwardServiceBillFromReprint")
    public ResponseEntity<Void> apiInwardsearchNavigatetocancelinwardservicebillfromreprint() {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.navigateToCancelInwardServiceBillFromReprint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/cancelProfessional")
    public ResponseEntity<Void> apiInwardsearchCancelprofessional(@RequestBody InwardSearchCancelProfessionalRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        bean.setComment(body.comment());
        bean.setExpectedBillId(body.expectedBillId());
        bean.cancelProfessional();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchCancelProfessionalRequest(String comment, String expectedBillId) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSearch/navigateToProfessionalFeeList")
    public ResponseEntity<Void> apiInwardsearchNavigatetoprofessionalfeelist(@RequestBody InwardSearchNavigateToProfessionalFeeListRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g5();
        if (gates.g17() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setComment(body.comment()); }
        bean.setExpectedBillId(body.expectedBillId());
        bean.navigateToProfessionalFeeList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchNavigateToProfessionalFeeListRequest(String comment, String expectedBillId) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardSearch/withProfessionalFee")
    public ResponseEntity<Boolean> apiInwardsearchWithprofessionalfee() {
        InwardSearch bean = inwardSearchProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSearch/inwardDepositCancelationPaymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiInwardsearchInwarddepositcancelationpaymentmethods() {
        InwardSearch bean = inwardSearchProvider.getObject();
        var optionSource = bean.getInwardDepositCancelationPaymentMethods();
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

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardSearch/refillPaymentDetail")
    public ResponseEntity<Void> apiInwardsearchRefillpaymentdetail(@RequestBody InwardSearchRefillPaymentDetailRequest body) {
        InwardSearch bean = inwardSearchProvider.getObject();
        {
            var allowedOptions = bean.getInwardDepositCancelationPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.refillPaymentDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardSearchRefillPaymentDetailRequest(String comment, PaymentMethod paymentMethod) {}
}
