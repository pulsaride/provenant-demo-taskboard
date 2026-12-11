package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.ClinicalFindingItemController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClinicalFindingItemControllerEndpoints {

    private final ObjectProvider<ClinicalFindingItemController> clinicalFindingItemControllerProvider;

    public RhClinicalFindingItemControllerEndpoints(ObjectProvider<ClinicalFindingItemController> clinicalFindingItemControllerProvider) {
        this.clinicalFindingItemControllerProvider = clinicalFindingItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalFindingItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clinicalFindingItemController/items")
    public ResponseEntity<List<Map<String, String>>> apiClinicalfindingitemcontrollerItems() {
        ClinicalFindingItemController bean = clinicalFindingItemControllerProvider.getObject();
        var optionSource = bean.getItems();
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
}
