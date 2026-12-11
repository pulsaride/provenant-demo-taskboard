package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.ProcessController;
import com.divudi.domain.core.data.process.ProcessStepActionType;
import com.divudi.core.entity.process.ProcessStepDefinition;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProcessControllerEndpoints {

    private final ObjectProvider<ProcessController> processControllerProvider;

    public RhProcessControllerEndpoints(ObjectProvider<ProcessController> processControllerProvider) {
        this.processControllerProvider = processControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processController/navigateToListProcesses")
    public ResponseEntity<Void> apiProcesscontrollerNavigatetolistprocesses() {
        ProcessController bean = processControllerProvider.getObject();
        bean.navigateToListProcesses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/processController/toDate")
    public ResponseEntity<Date> apiProcesscontrollerTodate() {
        ProcessController bean = processControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/processController/processStepActionTypes")
    public ResponseEntity<List<Map<String, String>>> apiProcesscontrollerProcessstepactiontypes() {
        ProcessController bean = processControllerProvider.getObject();
        var optionSource = bean.getProcessStepActionTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getDisplayLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/processController/processStepDefinition")
    public ResponseEntity<ProcessControllerProcessStepDefinitionView> apiProcesscontrollerProcessstepdefinition() {
        ProcessController bean = processControllerProvider.getObject();
        return ResponseEntity.ok(toProcessControllerProcessStepDefinitionView(bean.getProcessStepDefinition()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ProcessControllerProcessStepDefinitionView(String name) {}

    private static ProcessControllerProcessStepDefinitionView toProcessControllerProcessStepDefinitionView(ProcessStepDefinition source) {
        return source == null ? null : new ProcessControllerProcessStepDefinitionView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/processController/fromDate")
    public ResponseEntity<Date> apiProcesscontrollerFromdate() {
        ProcessController bean = processControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processController/navigateToStartNewProcessInstance")
    public ResponseEntity<Void> apiProcesscontrollerNavigatetostartnewprocessinstance() {
        ProcessController bean = processControllerProvider.getObject();
        bean.navigateToStartNewProcessInstance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.process.ProcessController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/processController/navigateToProcessIndex")
    public ResponseEntity<Void> apiProcesscontrollerNavigatetoprocessindex() {
        ProcessController bean = processControllerProvider.getObject();
        bean.navigateToProcessIndex();
        return ResponseEntity.noContent().build();
    }
}
