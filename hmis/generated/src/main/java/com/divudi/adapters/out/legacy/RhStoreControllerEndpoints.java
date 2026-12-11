package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.StoreController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreControllerEndpoints {

    private final ObjectProvider<StoreController> storeControllerProvider;

    public RhStoreControllerEndpoints(ObjectProvider<StoreController> storeControllerProvider) {
        this.storeControllerProvider = storeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToImportWithCategory")
    public ResponseEntity<Void> apiStorecontrollerNavigatetoimportwithcategory() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToImportWithCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToManageMakes")
    public ResponseEntity<Void> apiStorecontrollerNavigatetomanagemakes() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToManageMakes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToConsumableCategory")
    public ResponseEntity<Void> apiStorecontrollerNavigatetoconsumablecategory() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToConsumableCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToImportFromExcel")
    public ResponseEntity<Void> apiStorecontrollerNavigatetoimportfromexcel() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToImportFromExcel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToImportWithStock")
    public ResponseEntity<Void> apiStorecontrollerNavigatetoimportwithstock() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToImportWithStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToManufacturers")
    public ResponseEntity<Void> apiStorecontrollerNavigatetomanufacturers() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToManufacturers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StoreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController/navigateToItemMaster")
    public ResponseEntity<Void> apiStorecontrollerNavigatetoitemmaster() {
        StoreController bean = storeControllerProvider.getObject();
        bean.navigateToItemMaster();
        return ResponseEntity.noContent().build();
    }
}
