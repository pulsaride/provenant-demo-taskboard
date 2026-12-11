package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.DiagnosisController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDiagnosisControllerEndpoints {

    private final ObjectProvider<DiagnosisController> diagnosisControllerProvider;

    public RhDiagnosisControllerEndpoints(ObjectProvider<DiagnosisController> diagnosisControllerProvider) {
        this.diagnosisControllerProvider = diagnosisControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DiagnosisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/diagnosisController/prepareAdd")
    public ResponseEntity<Void> apiDiagnosiscontrollerPrepareadd(@RequestBody DiagnosisControllerPrepareAddRequest body) {
        DiagnosisController bean = diagnosisControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiagnosisControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.DiagnosisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/diagnosisController/downloadAsExcel")
    public ResponseEntity<Void> apiDiagnosiscontrollerDownloadasexcel(@RequestBody DiagnosisControllerDownloadAsExcelRequest body) {
        DiagnosisController bean = diagnosisControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiagnosisControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.DiagnosisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/diagnosisController/navigateToListDiagnoses")
    public ResponseEntity<Void> apiDiagnosiscontrollerNavigatetolistdiagnoses() {
        DiagnosisController bean = diagnosisControllerProvider.getObject();
        bean.navigateToListDiagnoses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DiagnosisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/diagnosisController/navigateToManageDiagnoses")
    public ResponseEntity<Void> apiDiagnosiscontrollerNavigatetomanagediagnoses() {
        DiagnosisController bean = diagnosisControllerProvider.getObject();
        bean.navigateToManageDiagnoses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DiagnosisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/diagnosisController/saveSelected")
    public ResponseEntity<Void> apiDiagnosiscontrollerSaveselected(@RequestBody DiagnosisControllerSaveSelectedRequest body) {
        DiagnosisController bean = diagnosisControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DiagnosisControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}
}
