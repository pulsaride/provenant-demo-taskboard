package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.common.TheatreController;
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
public class RhTheatreControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<TheatreController> theatreControllerProvider;

    public RhTheatreControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<TheatreController> theatreControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.theatreControllerProvider = theatreControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TheatreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/theatreController/prepareAdd")
    public ResponseEntity<Void> apiTheatrecontrollerPrepareadd(@RequestBody TheatreControllerPrepareAddRequest body) {
        TheatreController bean = theatreControllerProvider.getObject();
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
    public record TheatreControllerPrepareAddRequest(String current, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.TheatreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/theatreController/saveSelected")
    public ResponseEntity<Void> apiTheatrecontrollerSaveselected(@RequestBody TheatreControllerSaveSelectedRequest body) {
        TheatreController bean = theatreControllerProvider.getObject();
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
    public record TheatreControllerSaveSelectedRequest(String current, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.TheatreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/theatreController/items")
    public ResponseEntity<List<Map<String, String>>> apiTheatrecontrollerItems() {
        TheatreController bean = theatreControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.TheatreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/theatreController/delete")
    public ResponseEntity<Void> apiTheatrecontrollerDelete(@RequestBody TheatreControllerDeleteRequest body) {
        TheatreController bean = theatreControllerProvider.getObject();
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
    public record TheatreControllerDeleteRequest(String current, String currentName) {}
}
