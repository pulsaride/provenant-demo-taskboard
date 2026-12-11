package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.adapters.out.legacy.bean.common.FormFormatController;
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
public class RhFormFormatControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<FormFormatController> formFormatControllerProvider;

    public RhFormFormatControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<FormFormatController> formFormatControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.formFormatControllerProvider = formFormatControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/formFormatController/navigateToManageForms")
    public ResponseEntity<Void> apiFormformatcontrollerNavigatetomanageforms() {
        FormFormatController bean = formFormatControllerProvider.getObject();
        bean.navigateToManageForms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/formFormatController/items")
    public ResponseEntity<List<Map<String, String>>> apiFormformatcontrollerItems() {
        FormFormatController bean = formFormatControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/formFormatController/fillStaffDetailReport")
    public ResponseEntity<Void> apiFormformatcontrollerFillstaffdetailreport(@RequestBody FormFormatControllerFillStaffDetailReportRequest body) {
        FormFormatController bean = formFormatControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedFormCategory = CategoryEntityConverter.asObject(body.formCategory(), categoryControllerBean);
        {
            var allowedOptions = bean.getItems();
            if (convertedFormCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedFormCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFormCategory(convertedFormCategory);
        bean.fillStaffDetailReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FormFormatControllerFillStaffDetailReportRequest(String formCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/formFormatController/saveSelected")
    public ResponseEntity<Void> apiFormformatcontrollerSaveselected(@RequestBody FormFormatControllerSaveSelectedRequest body) {
        FormFormatController bean = formFormatControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FormFormatControllerSaveSelectedRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/formFormatController/delete")
    public ResponseEntity<Void> apiFormformatcontrollerDelete(@RequestBody FormFormatControllerDeleteRequest body) {
        FormFormatController bean = formFormatControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FormFormatControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.FormFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/formFormatController/prepareAdd")
    public ResponseEntity<Void> apiFormformatcontrollerPrepareadd(@RequestBody FormFormatControllerPrepareAddRequest body) {
        FormFormatController bean = formFormatControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FormFormatControllerPrepareAddRequest(String currentDescription, String currentName) {}
}
