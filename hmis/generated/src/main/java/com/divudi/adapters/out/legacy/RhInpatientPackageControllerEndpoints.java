package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientPackageController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientPackageControllerEndpoints {

    private final ObjectProvider<InpatientPackageController> inpatientPackageControllerProvider;

    public RhInpatientPackageControllerEndpoints(ObjectProvider<InpatientPackageController> inpatientPackageControllerProvider) {
        this.inpatientPackageControllerProvider = inpatientPackageControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientPackageController/navigateToManageInpatientPackagesFromMenu")
    public ResponseEntity<Void> apiInpatientpackagecontrollerNavigatetomanageinpatientpackagesfrommenu() {
        InpatientPackageController bean = inpatientPackageControllerProvider.getObject();
        bean.navigateToManageInpatientPackagesFromMenu();
        return ResponseEntity.noContent().build();
    }
}
