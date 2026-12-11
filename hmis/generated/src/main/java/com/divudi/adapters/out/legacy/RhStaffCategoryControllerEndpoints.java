package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffCategoryControllerEndpoints {

    private final ObjectProvider<StaffCategoryController> staffCategoryControllerProvider;

    public RhStaffCategoryControllerEndpoints(ObjectProvider<StaffCategoryController> staffCategoryControllerProvider) {
        this.staffCategoryControllerProvider = staffCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffCategoryController/delete")
    public ResponseEntity<Void> apiStaffcategorycontrollerDelete(@RequestBody StaffCategoryControllerDeleteRequest body) {
        StaffCategoryController bean = staffCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffCategoryControllerDeleteRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffCategoryController/prepareAdd")
    public ResponseEntity<Void> apiStaffcategorycontrollerPrepareadd(@RequestBody StaffCategoryControllerPrepareAddRequest body) {
        StaffCategoryController bean = staffCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffCategoryControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffCategoryController/saveSelected")
    public ResponseEntity<Void> apiStaffcategorycontrollerSaveselected(@RequestBody StaffCategoryControllerSaveSelectedRequest body) {
        StaffCategoryController bean = staffCategoryControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffCategoryControllerSaveSelectedRequest(String currentName) {}
}
