package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomCategoryController;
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
public class RhRoomCategoryControllerEndpoints {

    private final ObjectProvider<RoomCategoryController> roomCategoryControllerProvider;

    public RhRoomCategoryControllerEndpoints(ObjectProvider<RoomCategoryController> roomCategoryControllerProvider) {
        this.roomCategoryControllerProvider = roomCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/roomCategoryController/items")
    public ResponseEntity<List<Map<String, String>>> apiRoomcategorycontrollerItems() {
        RoomCategoryController bean = roomCategoryControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.RoomCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomCategoryController/saveSelected")
    public ResponseEntity<Void> apiRoomcategorycontrollerSaveselected(@RequestBody RoomCategoryControllerSaveSelectedRequest body) {
        RoomCategoryController bean = roomCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomCategoryControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.RoomCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomCategoryController/prepareAdd")
    public ResponseEntity<Void> apiRoomcategorycontrollerPrepareadd(@RequestBody RoomCategoryControllerPrepareAddRequest body) {
        RoomCategoryController bean = roomCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomCategoryControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.inward.RoomCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomCategoryController/delete")
    public ResponseEntity<Void> apiRoomcategorycontrollerDelete(@RequestBody RoomCategoryControllerDeleteRequest body) {
        RoomCategoryController bean = roomCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomCategoryControllerDeleteRequest(String currentName) {}
}
