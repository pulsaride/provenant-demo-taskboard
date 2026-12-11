package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDrawerControllerEndpoints {

    private final ObjectProvider<DrawerController> drawerControllerProvider;

    public RhDrawerControllerEndpoints(ObjectProvider<DrawerController> drawerControllerProvider) {
        this.drawerControllerProvider = drawerControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerController/prepareAdd")
    public ResponseEntity<Void> apiDrawercontrollerPrepareadd(@RequestBody DrawerControllerPrepareAddRequest body) {
        DrawerController bean = drawerControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DrawerControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerController/saveSelected")
    public ResponseEntity<Void> apiDrawercontrollerSaveselected(@RequestBody DrawerControllerSaveSelectedRequest body) {
        DrawerController bean = drawerControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DrawerControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerController/delete")
    public ResponseEntity<Void> apiDrawercontrollerDelete(@RequestBody DrawerControllerDeleteRequest body) {
        DrawerController bean = drawerControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DrawerControllerDeleteRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.DrawerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/drawerController/createDrawers")
    public ResponseEntity<Void> apiDrawercontrollerCreatedrawers() {
        DrawerController bean = drawerControllerProvider.getObject();
        bean.createDrawers();
        return ResponseEntity.noContent().build();
    }
}
