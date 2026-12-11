package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.SymptomController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSymptomControllerEndpoints {

    private final ObjectProvider<SymptomController> symptomControllerProvider;

    public RhSymptomControllerEndpoints(ObjectProvider<SymptomController> symptomControllerProvider) {
        this.symptomControllerProvider = symptomControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.SymptomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/symptomController/delete")
    public ResponseEntity<Void> apiSymptomcontrollerDelete(@RequestBody SymptomControllerDeleteRequest body) {
        SymptomController bean = symptomControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SymptomControllerDeleteRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.SymptomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/symptomController/navigateToManageSymptoms")
    public ResponseEntity<Void> apiSymptomcontrollerNavigatetomanagesymptoms() {
        SymptomController bean = symptomControllerProvider.getObject();
        bean.navigateToManageSymptoms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.SymptomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/symptomController/saveSelected")
    public ResponseEntity<Void> apiSymptomcontrollerSaveselected(@RequestBody SymptomControllerSaveSelectedRequest body) {
        SymptomController bean = symptomControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SymptomControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.SymptomController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/symptomController/downloadAsExcel")
    public ResponseEntity<Void> apiSymptomcontrollerDownloadasexcel(@RequestBody SymptomControllerDownloadAsExcelRequest body) {
        SymptomController bean = symptomControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SymptomControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}
}
