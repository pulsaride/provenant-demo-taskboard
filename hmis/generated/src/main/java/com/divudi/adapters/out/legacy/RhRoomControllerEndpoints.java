package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.adapters.out.legacy.bean.inward.RoomCategoryController;
import com.divudi.adapters.out.legacy.bean.inward.RoomController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRoomControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<RoomCategoryController> roomCategoryControllerProvider;
    private final ObjectProvider<RoomController> roomControllerProvider;

    public RhRoomControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<RoomCategoryController> roomCategoryControllerProvider, ObjectProvider<RoomController> roomControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.roomCategoryControllerProvider = roomCategoryControllerProvider;
        this.roomControllerProvider = roomControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.RoomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomController/delete")
    public ResponseEntity<Void> apiRoomcontrollerDelete(@RequestBody RoomControllerDeleteRequest body) {
        RoomController bean = roomControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        RoomCategoryController roomCategoryControllerBean = roomCategoryControllerProvider.getObject();
        var convertedCurrentParentCategory = CategoryEntityConverter.asObject(body.currentParentCategory(), categoryControllerBean);
        {
            var allowedOptions = roomCategoryControllerBean.getItems();
            if (convertedCurrentParentCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentParentCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFilled(body.currentFilled());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setParentCategory(convertedCurrentParentCategory);
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomControllerDeleteRequest(boolean currentFilled, String currentName, String currentParentCategory) {}

    // delegates to the retained backing bean com.divudi.bean.inward.RoomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomController/prepareAdd")
    public ResponseEntity<Void> apiRoomcontrollerPrepareadd(@RequestBody RoomControllerPrepareAddRequest body) {
        RoomController bean = roomControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        RoomCategoryController roomCategoryControllerBean = roomCategoryControllerProvider.getObject();
        var convertedCurrentParentCategory = CategoryEntityConverter.asObject(body.currentParentCategory(), categoryControllerBean);
        {
            var allowedOptions = roomCategoryControllerBean.getItems();
            if (convertedCurrentParentCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentParentCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFilled(body.currentFilled());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setParentCategory(convertedCurrentParentCategory);
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomControllerPrepareAddRequest(boolean currentFilled, String currentName, String currentParentCategory) {}

    // delegates to the retained backing bean com.divudi.bean.inward.RoomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/roomController/saveSelected")
    public ResponseEntity<Void> apiRoomcontrollerSaveselected(@RequestBody RoomControllerSaveSelectedRequest body) {
        RoomController bean = roomControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        RoomCategoryController roomCategoryControllerBean = roomCategoryControllerProvider.getObject();
        var convertedCurrentParentCategory = CategoryEntityConverter.asObject(body.currentParentCategory(), categoryControllerBean);
        {
            var allowedOptions = roomCategoryControllerBean.getItems();
            if (convertedCurrentParentCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentParentCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setFilled(body.currentFilled());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setParentCategory(convertedCurrentParentCategory);
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RoomControllerSaveSelectedRequest(boolean currentFilled, String currentName, String currentParentCategory) {}
}
