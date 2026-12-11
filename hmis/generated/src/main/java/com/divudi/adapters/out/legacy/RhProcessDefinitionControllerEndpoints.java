package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.ProcessDefinitionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProcessDefinitionControllerEndpoints {

    private final ObjectProvider<ProcessDefinitionController> processDefinitionControllerProvider;

    public RhProcessDefinitionControllerEndpoints(ObjectProvider<ProcessDefinitionController> processDefinitionControllerProvider) {
        this.processDefinitionControllerProvider = processDefinitionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processDefinitionController/navigateToManageProcessDefinitions")
    public ResponseEntity<Void> apiProcessdefinitioncontrollerNavigatetomanageprocessdefinitions() {
        ProcessDefinitionController bean = processDefinitionControllerProvider.getObject();
        bean.navigateToManageProcessDefinitions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/processDefinitionController/saveOrUpdateProcess")
    public ResponseEntity<Void> apiProcessdefinitioncontrollerSaveorupdateprocess(@RequestBody ProcessDefinitionControllerSaveOrUpdateProcessRequest body) {
        ProcessDefinitionController bean = processDefinitionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrent().setActive(body.currentActive()); }
        if (!controlDisabled0) { bean.getCurrent().setDescription(body.currentDescription()); }
        if (!controlDisabled0) { bean.getCurrent().setName(body.currentName()); }
        if (!controlDisabled0) { bean.getCurrent().setVersion(body.currentVersion()); }
        bean.saveOrUpdateProcess();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProcessDefinitionControllerSaveOrUpdateProcessRequest(boolean currentActive, String currentDescription, String currentName, String currentVersion) {}

    // delegates to the retained backing bean com.divudi.bean.process.ProcessDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/processDefinitionController/addNewProcess")
    public ResponseEntity<Void> apiProcessdefinitioncontrollerAddnewprocess(@RequestBody ProcessDefinitionControllerAddNewProcessRequest body) {
        ProcessDefinitionController bean = processDefinitionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrent().setActive(body.currentActive()); }
        if (!controlDisabled0) { bean.getCurrent().setDescription(body.currentDescription()); }
        if (!controlDisabled0) { bean.getCurrent().setName(body.currentName()); }
        if (!controlDisabled0) { bean.getCurrent().setVersion(body.currentVersion()); }
        bean.addNewProcess();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProcessDefinitionControllerAddNewProcessRequest(boolean currentActive, String currentDescription, String currentName, String currentVersion) {}

    // delegates to the retained backing bean com.divudi.bean.process.ProcessDefinitionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/processDefinitionController/reset")
    public ResponseEntity<Void> apiProcessdefinitioncontrollerReset(@RequestBody ProcessDefinitionControllerResetRequest body) {
        ProcessDefinitionController bean = processDefinitionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrent().setActive(body.currentActive()); }
        if (!controlDisabled0) { bean.getCurrent().setDescription(body.currentDescription()); }
        if (!controlDisabled0) { bean.getCurrent().setName(body.currentName()); }
        if (!controlDisabled0) { bean.getCurrent().setVersion(body.currentVersion()); }
        bean.reset();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProcessDefinitionControllerResetRequest(boolean currentActive, String currentDescription, String currentName, String currentVersion) {}
}
