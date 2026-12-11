package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ServiceCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhServiceCategoryControllerEndpoints {

    private final ObjectProvider<ServiceCategoryController> serviceCategoryControllerProvider;

    public RhServiceCategoryControllerEndpoints(ObjectProvider<ServiceCategoryController> serviceCategoryControllerProvider) {
        this.serviceCategoryControllerProvider = serviceCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceCategoryController/prepareAdd")
    public ResponseEntity<Void> apiServicecategorycontrollerPrepareadd(@RequestBody ServiceCategoryControllerPrepareAddRequest body) {
        ServiceCategoryController bean = serviceCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceCategoryControllerPrepareAddRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.ServiceCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceCategoryController/saveSelected")
    public ResponseEntity<Void> apiServicecategorycontrollerSaveselected(@RequestBody ServiceCategoryControllerSaveSelectedRequest body) {
        ServiceCategoryController bean = serviceCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceCategoryControllerSaveSelectedRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.ServiceCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceCategoryController/delete")
    public ResponseEntity<Void> apiServicecategorycontrollerDelete(@RequestBody ServiceCategoryControllerDeleteRequest body) {
        ServiceCategoryController bean = serviceCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceCategoryControllerDeleteRequest(String currentDescription, String currentName) {}
}
