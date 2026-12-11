package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientPackageAdmissionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientPackageAdmissionControllerEndpoints {

    private final ObjectProvider<InpatientPackageAdmissionController> inpatientPackageAdmissionControllerProvider;

    public RhInpatientPackageAdmissionControllerEndpoints(ObjectProvider<InpatientPackageAdmissionController> inpatientPackageAdmissionControllerProvider) {
        this.inpatientPackageAdmissionControllerProvider = inpatientPackageAdmissionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPackageAdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientPackageAdmissionController/navigateToPackageAdmitFromMenu")
    public ResponseEntity<Void> apiInpatientpackageadmissioncontrollerNavigatetopackageadmitfrommenu() {
        InpatientPackageAdmissionController bean = inpatientPackageAdmissionControllerProvider.getObject();
        bean.navigateToPackageAdmitFromMenu();
        return ResponseEntity.noContent().build();
    }
}
