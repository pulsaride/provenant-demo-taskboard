package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PackageNameController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPackageNameControllerEndpoints {

    private final ObjectProvider<PackageNameController> packageNameControllerProvider;

    public RhPackageNameControllerEndpoints(ObjectProvider<PackageNameController> packageNameControllerProvider) {
        this.packageNameControllerProvider = packageNameControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageNameController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/packageNameController/navigateToPackageNames")
    public ResponseEntity<Void> apiPackagenamecontrollerNavigatetopackagenames() {
        PackageNameController bean = packageNameControllerProvider.getObject();
        bean.navigateToPackageNames();
        return ResponseEntity.noContent().build();
    }
}
