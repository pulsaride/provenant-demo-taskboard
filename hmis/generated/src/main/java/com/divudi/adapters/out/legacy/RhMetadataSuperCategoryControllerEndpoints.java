package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.MetadataSuperCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMetadataSuperCategoryControllerEndpoints {

    private final ObjectProvider<MetadataSuperCategoryController> metadataSuperCategoryControllerProvider;

    public RhMetadataSuperCategoryControllerEndpoints(ObjectProvider<MetadataSuperCategoryController> metadataSuperCategoryControllerProvider) {
        this.metadataSuperCategoryControllerProvider = metadataSuperCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.MetadataSuperCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/metadataSuperCategoryController/catName")
    public ResponseEntity<String> apiMetadatasupercategorycontrollerCatname() {
        MetadataSuperCategoryController bean = metadataSuperCategoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCatName());
    }
}
