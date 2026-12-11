package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.TimedItemCategoryController;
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
public class RhTimedItemCategoryControllerEndpoints {

    private final ObjectProvider<TimedItemCategoryController> timedItemCategoryControllerProvider;

    public RhTimedItemCategoryControllerEndpoints(ObjectProvider<TimedItemCategoryController> timedItemCategoryControllerProvider) {
        this.timedItemCategoryControllerProvider = timedItemCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/timedItemCategoryController/saveSelected")
    public ResponseEntity<Void> apiTimeditemcategorycontrollerSaveselected(@RequestBody TimedItemCategoryControllerSaveSelectedRequest body) {
        TimedItemCategoryController bean = timedItemCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TimedItemCategoryControllerSaveSelectedRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/timedItemCategoryController/delete")
    public ResponseEntity<Void> apiTimeditemcategorycontrollerDelete(@RequestBody TimedItemCategoryControllerDeleteRequest body) {
        TimedItemCategoryController bean = timedItemCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TimedItemCategoryControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/timedItemCategoryController/items")
    public ResponseEntity<List<Map<String, String>>> apiTimeditemcategorycontrollerItems() {
        TimedItemCategoryController bean = timedItemCategoryControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.TimedItemCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/timedItemCategoryController/prepareAdd")
    public ResponseEntity<Void> apiTimeditemcategorycontrollerPrepareadd(@RequestBody TimedItemCategoryControllerPrepareAddRequest body) {
        TimedItemCategoryController bean = timedItemCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TimedItemCategoryControllerPrepareAddRequest(String currentDescription, String currentName) {}
}
