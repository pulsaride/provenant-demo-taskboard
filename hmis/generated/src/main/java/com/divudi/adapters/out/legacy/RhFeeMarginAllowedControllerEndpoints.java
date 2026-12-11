package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.FeeMarginAllowedController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFeeMarginAllowedControllerEndpoints {

    private final ObjectProvider<FeeMarginAllowedController> feeMarginAllowedControllerProvider;

    public RhFeeMarginAllowedControllerEndpoints(ObjectProvider<FeeMarginAllowedController> feeMarginAllowedControllerProvider) {
        this.feeMarginAllowedControllerProvider = feeMarginAllowedControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.FeeMarginAllowedController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/feeMarginAllowedController/navigateToManageFeeMarginAllowed")
    public ResponseEntity<Void> apiFeemarginallowedcontrollerNavigatetomanagefeemarginallowed() {
        ConversationRuntime.ensureViewConversation();
        FeeMarginAllowedController bean = feeMarginAllowedControllerProvider.getObject();
        bean.navigateToManageFeeMarginAllowed();
        return ResponseEntity.noContent().build();
    }
}
