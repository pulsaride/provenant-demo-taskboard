package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.ShiftController;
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
public class RhShiftControllerEndpoints {

    private final ObjectProvider<ShiftController> shiftControllerProvider;

    public RhShiftControllerEndpoints(ObjectProvider<ShiftController> shiftControllerProvider) {
        this.shiftControllerProvider = shiftControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/shiftController/completeShift")
    public ResponseEntity<List<Map<String, String>>> apiShiftcontrollerCompleteshift(@RequestParam(name = "query", required = false) String query) {
        ShiftController bean = shiftControllerProvider.getObject();
        var optionSource = bean.completeShift(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ShiftEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftController/checked")
    public ResponseEntity<Boolean> apiShiftcontrollerChecked() {
        ShiftController bean = shiftControllerProvider.getObject();
        return ResponseEntity.ok(bean.isChecked());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftController/prepareAdd")
    public ResponseEntity<Void> apiShiftcontrollerPrepareadd() {
        ShiftController bean = shiftControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }
}
