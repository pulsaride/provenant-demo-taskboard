package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.common.KitchenController;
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
public class RhKitchenControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<KitchenController> kitchenControllerProvider;

    public RhKitchenControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<KitchenController> kitchenControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.kitchenControllerProvider = kitchenControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.KitchenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/kitchenController/prepareAdd")
    public ResponseEntity<Void> apiKitchencontrollerPrepareadd(@RequestBody KitchenControllerPrepareAddRequest body) {
        KitchenController bean = kitchenControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCurrent = DepartmentEntityConverter.asObject(body.current(), departmentControllerBean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record KitchenControllerPrepareAddRequest(String current, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.KitchenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/kitchenController/items")
    public ResponseEntity<List<Map<String, String>>> apiKitchencontrollerItems() {
        KitchenController bean = kitchenControllerProvider.getObject();
        var optionSource = bean.getItems();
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

    // delegates to the retained backing bean com.divudi.bean.common.KitchenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/kitchenController/delete")
    public ResponseEntity<Void> apiKitchencontrollerDelete(@RequestBody KitchenControllerDeleteRequest body) {
        KitchenController bean = kitchenControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCurrent = DepartmentEntityConverter.asObject(body.current(), departmentControllerBean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record KitchenControllerDeleteRequest(String current, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.KitchenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/kitchenController/saveSelected")
    public ResponseEntity<Void> apiKitchencontrollerSaveselected(@RequestBody KitchenControllerSaveSelectedRequest body) {
        KitchenController bean = kitchenControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCurrent = DepartmentEntityConverter.asObject(body.current(), departmentControllerBean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record KitchenControllerSaveSelectedRequest(String current, String currentName) {}
}
