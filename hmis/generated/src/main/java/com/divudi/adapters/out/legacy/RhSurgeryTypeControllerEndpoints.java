package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.SurgeryTypeController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSurgeryTypeControllerEndpoints {

    private final ObjectProvider<SurgeryTypeController> surgeryTypeControllerProvider;

    public RhSurgeryTypeControllerEndpoints(ObjectProvider<SurgeryTypeController> surgeryTypeControllerProvider) {
        this.surgeryTypeControllerProvider = surgeryTypeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryTypeController/prepareAdd")
    public ResponseEntity<Void> apiSurgerytypecontrollerPrepareadd(@RequestBody SurgeryTypeControllerPrepareAddRequest body) {
        SurgeryTypeController bean = surgeryTypeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryTypeControllerPrepareAddRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryTypeController/delete")
    public ResponseEntity<Void> apiSurgerytypecontrollerDelete(@RequestBody SurgeryTypeControllerDeleteRequest body) {
        SurgeryTypeController bean = surgeryTypeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryTypeControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryTypeController/items")
    public ResponseEntity<List<Map<String, String>>> apiSurgerytypecontrollerItems() {
        SurgeryTypeController bean = surgeryTypeControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryTypeController/saveSelected")
    public ResponseEntity<Void> apiSurgerytypecontrollerSaveselected(@RequestBody SurgeryTypeControllerSaveSelectedRequest body) {
        SurgeryTypeController bean = surgeryTypeControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryTypeControllerSaveSelectedRequest(String currentDescription, String currentName) {}
}
