package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DiscardCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDiscardCategoryControllerEndpoints {

    private final ObjectProvider<DiscardCategoryController> discardCategoryControllerProvider;

    public RhDiscardCategoryControllerEndpoints(ObjectProvider<DiscardCategoryController> discardCategoryControllerProvider) {
        this.discardCategoryControllerProvider = discardCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DiscardCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/discardCategoryController/saveSelected")
    public ResponseEntity<Void> apiDiscardcategorycontrollerSaveselected(@RequestBody DiscardCategoryControllerSaveSelectedRequest body) {
        DiscardCategoryController bean = discardCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiscardCategoryControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DiscardCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/discardCategoryController/prepareAdd")
    public ResponseEntity<Void> apiDiscardcategorycontrollerPrepareadd(@RequestBody DiscardCategoryControllerPrepareAddRequest body) {
        DiscardCategoryController bean = discardCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiscardCategoryControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DiscardCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/discardCategoryController/delete")
    public ResponseEntity<Void> apiDiscardcategorycontrollerDelete(@RequestBody DiscardCategoryControllerDeleteRequest body) {
        DiscardCategoryController bean = discardCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiscardCategoryControllerDeleteRequest(String currentName) {}
}
