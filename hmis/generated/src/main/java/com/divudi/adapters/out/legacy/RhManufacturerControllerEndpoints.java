package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ManufacturerController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhManufacturerControllerEndpoints {

    private final ObjectProvider<ManufacturerController> manufacturerControllerProvider;

    public RhManufacturerControllerEndpoints(ObjectProvider<ManufacturerController> manufacturerControllerProvider) {
        this.manufacturerControllerProvider = manufacturerControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ManufacturerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/manufacturerController/delete")
    public ResponseEntity<Void> apiManufacturercontrollerDelete(@RequestBody ManufacturerControllerDeleteRequest body) {
        ManufacturerController bean = manufacturerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ManufacturerControllerDeleteRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ManufacturerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/manufacturerController/saveSelected")
    public ResponseEntity<Void> apiManufacturercontrollerSaveselected(@RequestBody ManufacturerControllerSaveSelectedRequest body) {
        ManufacturerController bean = manufacturerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ManufacturerControllerSaveSelectedRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ManufacturerController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/manufacturerController/prepareAdd")
    public ResponseEntity<Void> apiManufacturercontrollerPrepareadd(@RequestBody ManufacturerControllerPrepareAddRequest body) {
        ManufacturerController bean = manufacturerControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ManufacturerControllerPrepareAddRequest(String currentAddress, String currentInstitutionCode, String currentName, String currentPhone) {}
}
