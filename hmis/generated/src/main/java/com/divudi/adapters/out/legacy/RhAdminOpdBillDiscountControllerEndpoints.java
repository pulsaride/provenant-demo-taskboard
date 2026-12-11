package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.adapters.out.legacy.bean.opd.AdminOpdBillDiscountController;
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
public class RhAdminOpdBillDiscountControllerEndpoints {

    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;
    private final ObjectProvider<AdminOpdBillDiscountController> adminOpdBillDiscountControllerProvider;

    public RhAdminOpdBillDiscountControllerEndpoints(ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider, ObjectProvider<AdminOpdBillDiscountController> adminOpdBillDiscountControllerProvider) {
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
        this.adminOpdBillDiscountControllerProvider = adminOpdBillDiscountControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.opd.AdminOpdBillDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/adminOpdBillDiscountController/applyDiscountScheme")
    public ResponseEntity<?> apiAdminopdbilldiscountcontrollerApplydiscountscheme(@RequestBody AdminOpdBillDiscountControllerApplyDiscountSchemeRequest body) {
        AdminOpdBillDiscountController bean = adminOpdBillDiscountControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedNewPaymentScheme = PaymentSchemeEntityConverter.asObject(body.newPaymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForOPD();
            if (convertedNewPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedNewPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.adminComment() == null || body.adminComment().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setAdminComment(body.adminComment());
        bean.setNewPaymentScheme(convertedNewPaymentScheme);
        bean.applyDiscountScheme();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdminOpdBillDiscountControllerApplyDiscountSchemeRequest(String adminComment, String newPaymentScheme) {}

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

    // delegates to the retained backing bean com.divudi.bean.opd.AdminOpdBillDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/adminOpdBillDiscountController/adminComment")
    public ResponseEntity<String> apiAdminopdbilldiscountcontrollerAdmincomment() {
        AdminOpdBillDiscountController bean = adminOpdBillDiscountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdminComment());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.AdminOpdBillDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/adminOpdBillDiscountController/navigateToApplyDiscount")
    public ResponseEntity<Void> apiAdminopdbilldiscountcontrollerNavigatetoapplydiscount() {
        AdminOpdBillDiscountController bean = adminOpdBillDiscountControllerProvider.getObject();
        bean.navigateToApplyDiscount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.AdminOpdBillDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/adminOpdBillDiscountController/calculatePreview")
    public ResponseEntity<?> apiAdminopdbilldiscountcontrollerCalculatepreview(@RequestBody AdminOpdBillDiscountControllerCalculatePreviewRequest body) {
        AdminOpdBillDiscountController bean = adminOpdBillDiscountControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedNewPaymentScheme = PaymentSchemeEntityConverter.asObject(body.newPaymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForOPD();
            if (convertedNewPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedNewPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.adminComment() == null || body.adminComment().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setAdminComment(body.adminComment());
        bean.setNewPaymentScheme(convertedNewPaymentScheme);
        bean.calculatePreview();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdminOpdBillDiscountControllerCalculatePreviewRequest(String adminComment, String newPaymentScheme) {}
}
