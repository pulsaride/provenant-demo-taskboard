package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ImporterController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhImporterControllerEndpoints {

    private final ObjectProvider<ImporterController> importerControllerProvider;

    public RhImporterControllerEndpoints(ObjectProvider<ImporterController> importerControllerProvider) {
        this.importerControllerProvider = importerControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ImporterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/importerController/saveSelected")
    public ResponseEntity<Void> apiImportercontrollerSaveselected(@RequestBody ImporterControllerSaveSelectedRequest body) {
        ImporterController bean = importerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ImporterControllerSaveSelectedRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ImporterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/importerController/prepareAdd")
    public ResponseEntity<Void> apiImportercontrollerPrepareadd(@RequestBody ImporterControllerPrepareAddRequest body) {
        ImporterController bean = importerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ImporterControllerPrepareAddRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ImporterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/importerController/delete")
    public ResponseEntity<Void> apiImportercontrollerDelete(@RequestBody ImporterControllerDeleteRequest body) {
        ImporterController bean = importerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ImporterControllerDeleteRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}
}
