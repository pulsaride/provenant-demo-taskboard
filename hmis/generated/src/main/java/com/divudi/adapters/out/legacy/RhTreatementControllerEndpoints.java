package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.TreatementController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTreatementControllerEndpoints {

    private final ObjectProvider<TreatementController> treatementControllerProvider;

    public RhTreatementControllerEndpoints(ObjectProvider<TreatementController> treatementControllerProvider) {
        this.treatementControllerProvider = treatementControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.TreatementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/treatementController/delete")
    public ResponseEntity<Void> apiTreatementcontrollerDelete(@RequestBody TreatementControllerDeleteRequest body) {
        TreatementController bean = treatementControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TreatementControllerDeleteRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.TreatementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/treatementController/prepareAdd")
    public ResponseEntity<Void> apiTreatementcontrollerPrepareadd(@RequestBody TreatementControllerPrepareAddRequest body) {
        TreatementController bean = treatementControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TreatementControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.TreatementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/treatementController/saveSelected")
    public ResponseEntity<Void> apiTreatementcontrollerSaveselected(@RequestBody TreatementControllerSaveSelectedRequest body) {
        TreatementController bean = treatementControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TreatementControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}
}
