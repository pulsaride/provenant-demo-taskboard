package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ServiceSubCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhServiceSubCategoryControllerEndpoints {

    private final ObjectProvider<ServiceSubCategoryController> serviceSubCategoryControllerProvider;

    public RhServiceSubCategoryControllerEndpoints(ObjectProvider<ServiceSubCategoryController> serviceSubCategoryControllerProvider) {
        this.serviceSubCategoryControllerProvider = serviceSubCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ServiceSubCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceSubCategoryController/prepareAdd")
    public ResponseEntity<Void> apiServicesubcategorycontrollerPrepareadd(@RequestBody ServiceSubCategoryControllerPrepareAddRequest body) {
        ServiceSubCategoryController bean = serviceSubCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceSubCategoryControllerPrepareAddRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.ServiceSubCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceSubCategoryController/delete")
    public ResponseEntity<Void> apiServicesubcategorycontrollerDelete(@RequestBody ServiceSubCategoryControllerDeleteRequest body) {
        ServiceSubCategoryController bean = serviceSubCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceSubCategoryControllerDeleteRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.ServiceSubCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/serviceSubCategoryController/saveSelected")
    public ResponseEntity<Void> apiServicesubcategorycontrollerSaveselected(@RequestBody ServiceSubCategoryControllerSaveSelectedRequest body) {
        ServiceSubCategoryController bean = serviceSubCategoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ServiceSubCategoryControllerSaveSelectedRequest(String currentDescription, String currentName) {}
}
