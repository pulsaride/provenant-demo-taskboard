package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.FeeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFeeControllerEndpoints {

    private final ObjectProvider<FeeController> feeControllerProvider;

    public RhFeeControllerEndpoints(ObjectProvider<FeeController> feeControllerProvider) {
        this.feeControllerProvider = feeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.FeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/feeController/navigateToAdminFee")
    public ResponseEntity<Void> apiFeecontrollerNavigatetoadminfee() {
        FeeController bean = feeControllerProvider.getObject();
        bean.navigateToAdminFee();
        return ResponseEntity.noContent().build();
    }
}
