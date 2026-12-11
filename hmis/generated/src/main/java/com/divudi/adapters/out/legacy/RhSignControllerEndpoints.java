package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.SignController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSignControllerEndpoints {

    private final ObjectProvider<SignController> signControllerProvider;

    public RhSignControllerEndpoints(ObjectProvider<SignController> signControllerProvider) {
        this.signControllerProvider = signControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.SignController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/signController/navigateToManageSigns")
    public ResponseEntity<Void> apiSigncontrollerNavigatetomanagesigns() {
        SignController bean = signControllerProvider.getObject();
        bean.navigateToManageSigns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.SignController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/signController/delete")
    public ResponseEntity<Void> apiSigncontrollerDelete(@RequestBody SignControllerDeleteRequest body) {
        SignController bean = signControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SignControllerDeleteRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.SignController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/signController/downloadAsExcel")
    public ResponseEntity<Void> apiSigncontrollerDownloadasexcel(@RequestBody SignControllerDownloadAsExcelRequest body) {
        SignController bean = signControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SignControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.SignController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/signController/prepareAdd")
    public ResponseEntity<Void> apiSigncontrollerPrepareadd(@RequestBody SignControllerPrepareAddRequest body) {
        SignController bean = signControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SignControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.SignController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/signController/saveSelected")
    public ResponseEntity<Void> apiSigncontrollerSaveselected(@RequestBody SignControllerSaveSelectedRequest body) {
        SignController bean = signControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SignControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}
}
