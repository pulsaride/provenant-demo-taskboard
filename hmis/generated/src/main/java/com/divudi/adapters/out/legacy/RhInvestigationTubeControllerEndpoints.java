package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationTubeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationTubeControllerEndpoints {

    private final ObjectProvider<InvestigationTubeController> investigationTubeControllerProvider;

    public RhInvestigationTubeControllerEndpoints(ObjectProvider<InvestigationTubeController> investigationTubeControllerProvider) {
        this.investigationTubeControllerProvider = investigationTubeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationTubeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationTubeController/prepareAdd")
    public ResponseEntity<Void> apiInvestigationtubecontrollerPrepareadd(@RequestBody InvestigationTubeControllerPrepareAddRequest body) {
        InvestigationTubeController bean = investigationTubeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationTubeControllerPrepareAddRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationTubeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationTubeController/delete")
    public ResponseEntity<Void> apiInvestigationtubecontrollerDelete(@RequestBody InvestigationTubeControllerDeleteRequest body) {
        InvestigationTubeController bean = investigationTubeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationTubeControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationTubeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationTubeController/navigateToManageContainers")
    public ResponseEntity<Void> apiInvestigationtubecontrollerNavigatetomanagecontainers() {
        InvestigationTubeController bean = investigationTubeControllerProvider.getObject();
        bean.navigateToManageContainers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationTubeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationTubeController/saveSelected")
    public ResponseEntity<Void> apiInvestigationtubecontrollerSaveselected(@RequestBody InvestigationTubeControllerSaveSelectedRequest body) {
        InvestigationTubeController bean = investigationTubeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationTubeControllerSaveSelectedRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationTubeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationTubeController/navigateToEditTube")
    public ResponseEntity<Void> apiInvestigationtubecontrollerNavigatetoedittube() {
        InvestigationTubeController bean = investigationTubeControllerProvider.getObject();
        bean.navigateToEditTube();
        return ResponseEntity.noContent().build();
    }
}
