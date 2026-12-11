package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.AdjustmentCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdjustmentCategoryControllerEndpoints {

    private final ObjectProvider<AdjustmentCategoryController> adjustmentCategoryControllerProvider;

    public RhAdjustmentCategoryControllerEndpoints(ObjectProvider<AdjustmentCategoryController> adjustmentCategoryControllerProvider) {
        this.adjustmentCategoryControllerProvider = adjustmentCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AdjustmentCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/adjustmentCategoryController/saveSelected")
    public ResponseEntity<Void> apiAdjustmentcategorycontrollerSaveselected(@RequestBody AdjustmentCategoryControllerSaveSelectedRequest body) {
        AdjustmentCategoryController bean = adjustmentCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdjustmentCategoryControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AdjustmentCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/adjustmentCategoryController/delete")
    public ResponseEntity<Void> apiAdjustmentcategorycontrollerDelete(@RequestBody AdjustmentCategoryControllerDeleteRequest body) {
        AdjustmentCategoryController bean = adjustmentCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdjustmentCategoryControllerDeleteRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AdjustmentCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/adjustmentCategoryController/prepareAdd")
    public ResponseEntity<Void> apiAdjustmentcategorycontrollerPrepareadd(@RequestBody AdjustmentCategoryControllerPrepareAddRequest body) {
        AdjustmentCategoryController bean = adjustmentCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdjustmentCategoryControllerPrepareAddRequest(String currentName) {}
}
