package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.AgentPaymentReceiveSearchController;
import com.divudi.bean.common.EnumController;
import com.divudi.core.data.PaymentMethod;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAgentPaymentReceiveSearchControllerEndpoints {

    private final ObjectProvider<AgentPaymentReceiveSearchController> agentPaymentReceiveSearchControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhAgentPaymentReceiveSearchControllerEndpoints(ObjectProvider<AgentPaymentReceiveSearchController> agentPaymentReceiveSearchControllerProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.agentPaymentReceiveSearchControllerProvider = agentPaymentReceiveSearchControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentPaymentReceiveSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentPaymentReceiveSearchController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiAgentpaymentreceivesearchcontrollerPaymentmethod() {
        AgentPaymentReceiveSearchController bean = agentPaymentReceiveSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentPaymentReceiveSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentPaymentReceiveSearchController/comment")
    public ResponseEntity<String> apiAgentpaymentreceivesearchcontrollerComment() {
        AgentPaymentReceiveSearchController bean = agentPaymentReceiveSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentPaymentReceiveSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/agentPaymentReceiveSearchController/cancelAgencyDepositBill")
    public ResponseEntity<?> apiAgentpaymentreceivesearchcontrollerCancelagencydepositbill(@RequestBody AgentPaymentReceiveSearchControllerCancelAgencyDepositBillRequest body) {
        AgentPaymentReceiveSearchController bean = agentPaymentReceiveSearchControllerProvider.getObject();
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
        bean.cancelAgencyDepositBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AgentPaymentReceiveSearchControllerCancelAgencyDepositBillRequest(String comment, PaymentMethod paymentMethod) {}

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

    // delegates to the retained backing bean com.divudi.bean.common.AgentPaymentReceiveSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/agentPaymentReceiveSearchController/navigateToCancelAgentBillView")
    public ResponseEntity<Void> apiAgentpaymentreceivesearchcontrollerNavigatetocancelagentbillview() {
        AgentPaymentReceiveSearchController bean = agentPaymentReceiveSearchControllerProvider.getObject();
        bean.navigateToCancelAgentBillView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentPaymentReceiveSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/agentPaymentReceiveSearchController/cancelCollectingCentreDepositBill")
    public ResponseEntity<?> apiAgentpaymentreceivesearchcontrollerCancelcollectingcentredepositbill(@RequestBody AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest body) {
        AgentPaymentReceiveSearchController bean = agentPaymentReceiveSearchControllerProvider.getObject();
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
        bean.cancelCollectingCentreDepositBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest(String comment, PaymentMethod paymentMethod) {}
}
