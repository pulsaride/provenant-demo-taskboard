package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.SampleController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSampleControllerEndpoints {

    private final ObjectProvider<SampleController> sampleControllerProvider;

    public RhSampleControllerEndpoints(ObjectProvider<SampleController> sampleControllerProvider) {
        this.sampleControllerProvider = sampleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.SampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sampleController/navigateToManageSpecimens")
    public ResponseEntity<Void> apiSamplecontrollerNavigatetomanagespecimens() {
        SampleController bean = sampleControllerProvider.getObject();
        bean.navigateToManageSpecimens();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.SampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sampleController/delete")
    public ResponseEntity<Void> apiSamplecontrollerDelete(@RequestBody SampleControllerDeleteRequest body) {
        SampleController bean = sampleControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SampleControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.SampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sampleController/navigateToEditItem")
    public ResponseEntity<Void> apiSamplecontrollerNavigatetoedititem() {
        SampleController bean = sampleControllerProvider.getObject();
        bean.navigateToEditItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.SampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sampleController/prepareAdd")
    public ResponseEntity<Void> apiSamplecontrollerPrepareadd(@RequestBody SampleControllerPrepareAddRequest body) {
        SampleController bean = sampleControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SampleControllerPrepareAddRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.SampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sampleController/saveSelected")
    public ResponseEntity<Void> apiSamplecontrollerSaveselected(@RequestBody SampleControllerSaveSelectedRequest body) {
        SampleController bean = sampleControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SampleControllerSaveSelectedRequest(String currentDescription, String currentName) {}
}
