package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AgentAndCcPaymentController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAgentAndCcPaymentControllerEndpoints {

    private final ObjectProvider<AgentAndCcPaymentController> agentAndCcPaymentControllerProvider;

    public RhAgentAndCcPaymentControllerEndpoints(ObjectProvider<AgentAndCcPaymentController> agentAndCcPaymentControllerProvider) {
        this.agentAndCcPaymentControllerProvider = agentAndCcPaymentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentAndCcPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentAndCcPaymentController/comment")
    public ResponseEntity<String> apiAgentandccpaymentcontrollerComment() {
        AgentAndCcPaymentController bean = agentAndCcPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentAndCcPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentAndCcPaymentController/amount")
    public ResponseEntity<Double> apiAgentandccpaymentcontrollerAmount() {
        AgentAndCcPaymentController bean = agentAndCcPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AgentAndCcPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/agentAndCcPaymentController/navigateToCcDeposit")
    public ResponseEntity<Void> apiAgentandccpaymentcontrollerNavigatetoccdeposit() {
        AgentAndCcPaymentController bean = agentAndCcPaymentControllerProvider.getObject();
        bean.navigateToCcDeposit();
        return ResponseEntity.noContent().build();
    }
}
