package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.TimedItemController;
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
public class RhTimedItemControllerEndpoints {

    private final ObjectProvider<TimedItemController> timedItemControllerProvider;

    public RhTimedItemControllerEndpoints(ObjectProvider<TimedItemController> timedItemControllerProvider) {
        this.timedItemControllerProvider = timedItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiTimeditemcontrollerInstitutiondepatrments() {
        TimedItemController bean = timedItemControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemController/reportedAs")
    public ResponseEntity<Boolean> apiTimeditemcontrollerReportedas() {
        TimedItemController bean = timedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.isReportedAs());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemController/items")
    public ResponseEntity<List<Map<String, String>>> apiTimeditemcontrollerItems() {
        TimedItemController bean = timedItemControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/timedItemController/prepareAdd")
    public ResponseEntity<Void> apiTimeditemcontrollerPrepareadd() {
        TimedItemController bean = timedItemControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemController/billedAs")
    public ResponseEntity<Boolean> apiTimeditemcontrollerBilledas() {
        TimedItemController bean = timedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledAs());
    }
}
