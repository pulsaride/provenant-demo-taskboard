package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerAdjustmentController;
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
public class RhDrawerAdjustmentControllerEndpoints {

    private final ObjectProvider<DrawerAdjustmentController> drawerAdjustmentControllerProvider;

    public RhDrawerAdjustmentControllerEndpoints(ObjectProvider<DrawerAdjustmentController> drawerAdjustmentControllerProvider) {
        this.drawerAdjustmentControllerProvider = drawerAdjustmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerAdjustmentController/submitAdjustmentRequest")
    public ResponseEntity<?> apiDraweradjustmentcontrollerSubmitadjustmentrequest(@RequestBody DrawerAdjustmentControllerSubmitAdjustmentRequestRequest body) {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.reason() == null || body.reason().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setAdjustmentDelta(body.adjustmentDelta());
        bean.setPaymentMethod(body.paymentMethod());
        bean.setReason(body.reason());
        bean.submitAdjustmentRequest();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DrawerAdjustmentControllerSubmitAdjustmentRequestRequest(Double adjustmentDelta, PaymentMethod paymentMethod, String reason) {}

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

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerAdjustmentController/adjustmentDelta")
    public ResponseEntity<Double> apiDraweradjustmentcontrollerAdjustmentdelta() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjustmentDelta());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerAdjustmentController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiDraweradjustmentcontrollerPaymentmethod() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerAdjustmentController/navigateToAdminAdjustment")
    public ResponseEntity<Void> apiDraweradjustmentcontrollerNavigatetoadminadjustment() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        bean.navigateToAdminAdjustment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/drawerAdjustmentController/makeNull")
    public ResponseEntity<Void> apiDraweradjustmentcontrollerMakenull() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerAdjustmentController/navigateToRequestAdjustment")
    public ResponseEntity<Void> apiDraweradjustmentcontrollerNavigatetorequestadjustment() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        bean.navigateToRequestAdjustment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/drawerAdjustmentController/reason")
    public ResponseEntity<String> apiDraweradjustmentcontrollerReason() {
        DrawerAdjustmentController bean = drawerAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReason());
    }
}
