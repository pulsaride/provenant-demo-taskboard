package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.kiosk.KioskController;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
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
public class RhKioskControllerEndpoints {

    private final ObjectProvider<KioskController> kioskControllerProvider;

    public RhKioskControllerEndpoints(ObjectProvider<KioskController> kioskControllerProvider) {
        this.kioskControllerProvider = kioskControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.kiosk.KioskController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/kioskController/updateSexByTitle")
    public ResponseEntity<Void> apiKioskcontrollerUpdatesexbytitle() {
        ConversationRuntime.ensureViewConversation();
        KioskController bean = kioskControllerProvider.getObject();
        bean.updateSexByTitle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.kiosk.KioskController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/kioskController/titles")
    public ResponseEntity<List<Map<String, String>>> apiKioskcontrollerTitles() {
        ConversationRuntime.ensureViewConversation();
        KioskController bean = kioskControllerProvider.getObject();
        var optionSource = bean.getTitles();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.kiosk.KioskController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/kioskController/sexValues")
    public ResponseEntity<List<Map<String, String>>> apiKioskcontrollerSexvalues() {
        ConversationRuntime.ensureViewConversation();
        KioskController bean = kioskControllerProvider.getObject();
        var optionSource = bean.getSexValues();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.kiosk.KioskController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/kioskController/searchPhone")
    public ResponseEntity<String> apiKioskcontrollerSearchphone() {
        ConversationRuntime.ensureViewConversation();
        KioskController bean = kioskControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPhone());
    }
}
