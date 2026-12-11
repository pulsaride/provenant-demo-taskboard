package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AreaController;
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
public class RhAreaControllerEndpoints {

    private final ObjectProvider<AreaController> areaControllerProvider;

    public RhAreaControllerEndpoints(ObjectProvider<AreaController> areaControllerProvider) {
        this.areaControllerProvider = areaControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AreaController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/areaController/completeArea")
    public ResponseEntity<List<Map<String, String>>> apiAreacontrollerCompletearea(@RequestParam(name = "query", required = false) String query) {
        AreaController bean = areaControllerProvider.getObject();
        var optionSource = bean.completeArea(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", AreaEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.AreaController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/areaController/saveSelected")
    public ResponseEntity<Void> apiAreacontrollerSaveselected(@RequestBody AreaControllerSaveSelectedRequest body) {
        AreaController bean = areaControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AreaControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.AreaController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/areaController/delete")
    public ResponseEntity<Void> apiAreacontrollerDelete(@RequestBody AreaControllerDeleteRequest body) {
        AreaController bean = areaControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AreaControllerDeleteRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.AreaController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/areaController/prepareAdd")
    public ResponseEntity<Void> apiAreacontrollerPrepareadd(@RequestBody AreaControllerPrepareAddRequest body) {
        AreaController bean = areaControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AreaControllerPrepareAddRequest(String currentName) {}
}
