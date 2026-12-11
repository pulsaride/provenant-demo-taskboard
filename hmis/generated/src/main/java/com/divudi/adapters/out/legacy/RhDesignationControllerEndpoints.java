package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.DesignationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDesignationControllerEndpoints {

    private final ObjectProvider<DesignationController> designationControllerProvider;

    public RhDesignationControllerEndpoints(ObjectProvider<DesignationController> designationControllerProvider) {
        this.designationControllerProvider = designationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.DesignationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designationController/delete")
    public ResponseEntity<Void> apiDesignationcontrollerDelete(@RequestBody DesignationControllerDeleteRequest body) {
        DesignationController bean = designationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignationControllerDeleteRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.DesignationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designationController/saveSelected")
    public ResponseEntity<Void> apiDesignationcontrollerSaveselected(@RequestBody DesignationControllerSaveSelectedRequest body) {
        DesignationController bean = designationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignationControllerSaveSelectedRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.hr.DesignationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designationController/prepareAdd")
    public ResponseEntity<Void> apiDesignationcontrollerPrepareadd(@RequestBody DesignationControllerPrepareAddRequest body) {
        DesignationController bean = designationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignationControllerPrepareAddRequest(String currentCode, String currentName) {}
}
