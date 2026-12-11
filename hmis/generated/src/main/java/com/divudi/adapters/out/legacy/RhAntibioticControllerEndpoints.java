package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.AntibioticController;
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
public class RhAntibioticControllerEndpoints {

    private final ObjectProvider<AntibioticController> antibioticControllerProvider;

    public RhAntibioticControllerEndpoints(ObjectProvider<AntibioticController> antibioticControllerProvider) {
        this.antibioticControllerProvider = antibioticControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.AntibioticController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/antibioticController/selectedItems")
    public ResponseEntity<List<Map<String, String>>> apiAntibioticcontrollerSelecteditems() {
        AntibioticController bean = antibioticControllerProvider.getObject();
        var optionSource = bean.getSelectedItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.lab.AntibioticController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/antibioticController/saveSelected")
    public ResponseEntity<Void> apiAntibioticcontrollerSaveselected(@RequestBody AntibioticControllerSaveSelectedRequest body) {
        AntibioticController bean = antibioticControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AntibioticControllerSaveSelectedRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.AntibioticController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/antibioticController/prepareAdd")
    public ResponseEntity<Void> apiAntibioticcontrollerPrepareadd(@RequestBody AntibioticControllerPrepareAddRequest body) {
        AntibioticController bean = antibioticControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AntibioticControllerPrepareAddRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.AntibioticController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/antibioticController/navigateToManageAntibiotics")
    public ResponseEntity<Void> apiAntibioticcontrollerNavigatetomanageantibiotics() {
        AntibioticController bean = antibioticControllerProvider.getObject();
        bean.navigateToManageAntibiotics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.AntibioticController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/antibioticController/delete")
    public ResponseEntity<Void> apiAntibioticcontrollerDelete(@RequestBody AntibioticControllerDeleteRequest body) {
        AntibioticController bean = antibioticControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AntibioticControllerDeleteRequest(String currentCode, String currentName) {}
}
