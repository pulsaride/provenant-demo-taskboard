package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreErrorChecking;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreErrorCheckingEndpoints {

    private final ObjectProvider<StoreErrorChecking> storeErrorCheckingProvider;

    public RhStoreErrorCheckingEndpoints(ObjectProvider<StoreErrorChecking> storeErrorCheckingProvider) {
        this.storeErrorCheckingProvider = storeErrorCheckingProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeErrorChecking/toDate")
    public ResponseEntity<Date> apiStoreerrorcheckingTodate() {
        StoreErrorChecking bean = storeErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeErrorChecking/calculatedStock")
    public ResponseEntity<Double> apiStoreerrorcheckingCalculatedstock() {
        StoreErrorChecking bean = storeErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getCalculatedStock());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeErrorChecking/fromDate")
    public ResponseEntity<Date> apiStoreerrorcheckingFromdate() {
        StoreErrorChecking bean = storeErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
