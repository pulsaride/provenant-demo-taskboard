package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreDealorController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreDealorControllerEndpoints {

    private final ObjectProvider<StoreDealorController> storeDealorControllerProvider;

    public RhStoreDealorControllerEndpoints(ObjectProvider<StoreDealorController> storeDealorControllerProvider) {
        this.storeDealorControllerProvider = storeDealorControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreDealorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeDealorController/saveSelected")
    public ResponseEntity<Void> apiStoredealorcontrollerSaveselected(@RequestBody StoreDealorControllerSaveSelectedRequest body) {
        StoreDealorController bean = storeDealorControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setChequePrintingName(body.currentChequePrintingName());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreDealorControllerSaveSelectedRequest(String currentAddress, String currentChequePrintingName, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, String currentInstitutionCode, String currentMobile, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreDealorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeDealorController/delete")
    public ResponseEntity<Void> apiStoredealorcontrollerDelete(@RequestBody StoreDealorControllerDeleteRequest body) {
        StoreDealorController bean = storeDealorControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setChequePrintingName(body.currentChequePrintingName());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreDealorControllerDeleteRequest(String currentAddress, String currentChequePrintingName, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, String currentInstitutionCode, String currentMobile, String currentName, String currentPhone) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreDealorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeDealorController/prepareAdd")
    public ResponseEntity<Void> apiStoredealorcontrollerPrepareadd(@RequestBody StoreDealorControllerPrepareAddRequest body) {
        StoreDealorController bean = storeDealorControllerProvider.getObject();
        bean.getCurrent().setAddress(body.currentAddress());
        bean.getCurrent().setChequePrintingName(body.currentChequePrintingName());
        bean.getCurrent().getContactPerson().setEmail(body.currentContactPersonEmail());
        bean.getCurrent().getContactPerson().setMobile(body.currentContactPersonMobile());
        bean.getCurrent().getContactPerson().setName(body.currentContactPersonName());
        bean.getCurrent().setEmail(body.currentEmail());
        bean.getCurrent().setFax(body.currentFax());
        bean.getCurrent().setInstitutionCode(body.currentInstitutionCode());
        bean.getCurrent().setMobile(body.currentMobile());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhone(body.currentPhone());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreDealorControllerPrepareAddRequest(String currentAddress, String currentChequePrintingName, String currentContactPersonEmail, String currentContactPersonMobile, String currentContactPersonName, String currentEmail, String currentFax, String currentInstitutionCode, String currentMobile, String currentName, String currentPhone) {}
}
