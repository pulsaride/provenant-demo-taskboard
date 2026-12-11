package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreSaleBhtController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreSaleBhtControllerEndpoints {

    private final ObjectProvider<StoreSaleBhtController> storeSaleBhtControllerProvider;

    public RhStoreSaleBhtControllerEndpoints(ObjectProvider<StoreSaleBhtController> storeSaleBhtControllerProvider) {
        this.storeSaleBhtControllerProvider = storeSaleBhtControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeSaleBhtController/qty")
    public ResponseEntity<Double> apiStoresalebhtcontrollerQty() {
        StoreSaleBhtController bean = storeSaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }
}
