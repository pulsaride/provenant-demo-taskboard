package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmaceuticalItemTypeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmaceuticalItemTypeControllerEndpoints {

    private final ObjectProvider<PharmaceuticalItemTypeController> pharmaceuticalItemTypeControllerProvider;

    public RhPharmaceuticalItemTypeControllerEndpoints(ObjectProvider<PharmaceuticalItemTypeController> pharmaceuticalItemTypeControllerProvider) {
        this.pharmaceuticalItemTypeControllerProvider = pharmaceuticalItemTypeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemTypeController/delete")
    public ResponseEntity<Void> apiPharmaceuticalitemtypecontrollerDelete(@RequestBody PharmaceuticalItemTypeControllerDeleteRequest body) {
        PharmaceuticalItemTypeController bean = pharmaceuticalItemTypeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemTypeControllerDeleteRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemTypeController/prepareAdd")
    public ResponseEntity<Void> apiPharmaceuticalitemtypecontrollerPrepareadd(@RequestBody PharmaceuticalItemTypeControllerPrepareAddRequest body) {
        PharmaceuticalItemTypeController bean = pharmaceuticalItemTypeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemTypeControllerPrepareAddRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmaceuticalItemTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmaceuticalItemTypeController/saveSelected")
    public ResponseEntity<Void> apiPharmaceuticalitemtypecontrollerSaveselected(@RequestBody PharmaceuticalItemTypeControllerSaveSelectedRequest body) {
        PharmaceuticalItemTypeController bean = pharmaceuticalItemTypeControllerProvider.getObject();
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmaceuticalItemTypeControllerSaveSelectedRequest(String currentName) {}
}
