package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferReceiveCancellationController;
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
public class RhTransferReceiveCancellationControllerEndpoints {

    private final ObjectProvider<TransferReceiveCancellationController> transferReceiveCancellationControllerProvider;

    public RhTransferReceiveCancellationControllerEndpoints(ObjectProvider<TransferReceiveCancellationController> transferReceiveCancellationControllerProvider) {
        this.transferReceiveCancellationControllerProvider = transferReceiveCancellationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveCancellationController/navigateToCancellationPreviewById")
    public ResponseEntity<Void> apiTransferreceivecancellationcontrollerNavigatetocancellationpreviewbyid() {
        TransferReceiveCancellationController bean = transferReceiveCancellationControllerProvider.getObject();
        bean.navigateToCancellationPreviewById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferReceiveCancellationController/cancellationReason")
    public ResponseEntity<String> apiTransferreceivecancellationcontrollerCancellationreason() {
        TransferReceiveCancellationController bean = transferReceiveCancellationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancellationReason());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferReceiveCancellationController/confirmCancellation")
    public ResponseEntity<?> apiTransferreceivecancellationcontrollerConfirmcancellation(@RequestBody String body) {
        TransferReceiveCancellationController bean = transferReceiveCancellationControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setCancellationReason(body);
        bean.confirmCancellation();
        return ResponseEntity.noContent().build();
    }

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

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveCancellationController/makeNull")
    public ResponseEntity<?> apiTransferreceivecancellationcontrollerMakenull(@RequestBody String body) {
        TransferReceiveCancellationController bean = transferReceiveCancellationControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setCancellationReason(body);
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
