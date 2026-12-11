package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreItemExcelManager;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreItemExcelManagerEndpoints {

    private final ObjectProvider<StoreItemExcelManager> storeItemExcelManagerProvider;

    public RhStoreItemExcelManagerEndpoints(ObjectProvider<StoreItemExcelManager> storeItemExcelManagerProvider) {
        this.storeItemExcelManagerProvider = storeItemExcelManagerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeItemExcelManager/importToExcelWithStock")
    public ResponseEntity<Void> apiStoreitemexcelmanagerImporttoexcelwithstock() {
        StoreItemExcelManager bean = storeItemExcelManagerProvider.getObject();
        bean.importToExcelWithStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeItemExcelManager/importToExcelWithCategory")
    public ResponseEntity<Void> apiStoreitemexcelmanagerImporttoexcelwithcategory() {
        StoreItemExcelManager bean = storeItemExcelManagerProvider.getObject();
        bean.importToExcelWithCategory();
        return ResponseEntity.noContent().build();
    }
}
