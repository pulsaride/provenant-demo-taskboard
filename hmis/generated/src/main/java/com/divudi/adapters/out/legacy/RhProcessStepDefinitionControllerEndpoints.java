package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.ProcessStepDefinitionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProcessStepDefinitionControllerEndpoints {

    private final ObjectProvider<ProcessStepDefinitionController> processStepDefinitionControllerProvider;

    public RhProcessStepDefinitionControllerEndpoints(ObjectProvider<ProcessStepDefinitionController> processStepDefinitionControllerProvider) {
        this.processStepDefinitionControllerProvider = processStepDefinitionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessStepDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processStepDefinitionController/navigateToManageProcessStepDefinitions")
    public ResponseEntity<Void> apiProcessstepdefinitioncontrollerNavigatetomanageprocessstepdefinitions() {
        ProcessStepDefinitionController bean = processStepDefinitionControllerProvider.getObject();
        bean.navigateToManageProcessStepDefinitions();
        return ResponseEntity.noContent().build();
    }
}
