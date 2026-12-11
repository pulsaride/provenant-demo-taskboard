package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhItemApplicationControllerEndpoints {

    private final ObjectProvider<ItemApplicationController> itemApplicationControllerProvider;

    public RhItemApplicationControllerEndpoints(ObjectProvider<ItemApplicationController> itemApplicationControllerProvider) {
        this.itemApplicationControllerProvider = itemApplicationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemApplicationController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @PostMapping("/api/itemApplicationController/reloadItems")
    public ResponseEntity<Void> apiItemapplicationcontrollerReloaditems() {
        ItemApplicationController bean = itemApplicationControllerProvider.getObject();
        bean.reloadItems();
        return ResponseEntity.noContent().build();
    }
}
