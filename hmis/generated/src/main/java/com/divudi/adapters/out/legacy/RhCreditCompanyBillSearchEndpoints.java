package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.CreditCompanyBillSearch;
import com.divudi.bean.common.EnumController;
import com.divudi.core.data.PaymentMethod;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhCreditCompanyBillSearchEndpoints {

    private final ObjectProvider<CreditCompanyBillSearch> creditCompanyBillSearchProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhCreditCompanyBillSearchEndpoints(ObjectProvider<CreditCompanyBillSearch> creditCompanyBillSearchProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.creditCompanyBillSearchProvider = creditCompanyBillSearchProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/creditCompanyBillSearch/cancelBill")
    public ResponseEntity<Void> apiCreditcompanybillsearchCancelbill(@RequestBody String body) {
        CreditCompanyBillSearch bean = creditCompanyBillSearchProvider.getObject();
        bean.setComment(body);
        bean.cancelBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyBillSearch/comment")
    public ResponseEntity<String> apiCreditcompanybillsearchComment() {
        CreditCompanyBillSearch bean = creditCompanyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyBillSearch/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCreditcompanybillsearchPaymentmethod() {
        CreditCompanyBillSearch bean = creditCompanyBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/creditCompanyBillSearch/cancelCreditCompanyPaymentBill")
    public ResponseEntity<?> apiCreditcompanybillsearchCancelcreditcompanypaymentbill(@RequestBody CreditCompanyBillSearchCancelCreditCompanyPaymentBillRequest body) {
        CreditCompanyBillSearch bean = creditCompanyBillSearchProvider.getObject();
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
        bean.cancelCreditCompanyPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CreditCompanyBillSearchCancelCreditCompanyPaymentBillRequest(String comment, PaymentMethod paymentMethod) {}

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
}
