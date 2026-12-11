package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.InstitutionBranchController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInstitutionBranchControllerEndpoints {

    private final ObjectProvider<InstitutionBranchController> institutionBranchControllerProvider;

    public RhInstitutionBranchControllerEndpoints(ObjectProvider<InstitutionBranchController> institutionBranchControllerProvider) {
        this.institutionBranchControllerProvider = institutionBranchControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionBranchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionBranchController/selectedBranchId")
    public ResponseEntity<Long> apiInstitutionbranchcontrollerSelectedbranchid() {
        InstitutionBranchController bean = institutionBranchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedBranchId());
    }
}
