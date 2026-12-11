package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.ProcessStepActionDefinitionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProcessStepActionDefinitionControllerEndpoints {

    private final ObjectProvider<ProcessStepActionDefinitionController> processStepActionDefinitionControllerProvider;

    public RhProcessStepActionDefinitionControllerEndpoints(ObjectProvider<ProcessStepActionDefinitionController> processStepActionDefinitionControllerProvider) {
        this.processStepActionDefinitionControllerProvider = processStepActionDefinitionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessStepActionDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processStepActionDefinitionController/navigateToManageProcessStepActionDefinitions")
    public ResponseEntity<Void> apiProcessstepactiondefinitioncontrollerNavigatetomanageprocessstepactiondefinitions() {
        ProcessStepActionDefinitionController bean = processStepActionDefinitionControllerProvider.getObject();
        bean.navigateToManageProcessStepActionDefinitions();
        return ResponseEntity.noContent().build();
    }
}
