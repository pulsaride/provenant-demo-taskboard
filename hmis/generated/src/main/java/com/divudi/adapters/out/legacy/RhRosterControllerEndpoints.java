package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.RosterController;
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
public class RhRosterControllerEndpoints {

    private final ObjectProvider<RosterController> rosterControllerProvider;

    public RhRosterControllerEndpoints(ObjectProvider<RosterController> rosterControllerProvider) {
        this.rosterControllerProvider = rosterControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.RosterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/rosterController/items")
    public ResponseEntity<List<Map<String, String>>> apiRostercontrollerItems() {
        RosterController bean = rosterControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", RosterEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.RosterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/rosterController/completeRoster")
    public ResponseEntity<List<Map<String, String>>> apiRostercontrollerCompleteroster(@RequestParam(name = "query", required = false) String query) {
        RosterController bean = rosterControllerProvider.getObject();
        var optionSource = bean.completeRoster(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", RosterEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
