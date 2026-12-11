package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationValidatorComponentController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationValidatorComponentControllerEndpoints {

    private final ObjectProvider<InvestigationValidatorComponentController> investigationValidatorComponentControllerProvider;

    public RhInvestigationValidatorComponentControllerEndpoints(ObjectProvider<InvestigationValidatorComponentController> investigationValidatorComponentControllerProvider) {
        this.investigationValidatorComponentControllerProvider = investigationValidatorComponentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationValidatorComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationValidatorComponentController/newValidatorName")
    public ResponseEntity<String> apiInvestigationvalidatorcomponentcontrollerNewvalidatorname() {
        InvestigationValidatorComponentController bean = investigationValidatorComponentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewValidatorName());
    }
}
