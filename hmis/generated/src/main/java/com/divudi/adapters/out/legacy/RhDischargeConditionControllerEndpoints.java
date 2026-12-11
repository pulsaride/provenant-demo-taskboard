package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.DischargeConditionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDischargeConditionControllerEndpoints {

    private final ObjectProvider<DischargeConditionController> dischargeConditionControllerProvider;

    public RhDischargeConditionControllerEndpoints(ObjectProvider<DischargeConditionController> dischargeConditionControllerProvider) {
        this.dischargeConditionControllerProvider = dischargeConditionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DischargeConditionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dischargeConditionController/saveSelected")
    public ResponseEntity<Void> apiDischargeconditioncontrollerSaveselected(@RequestBody DischargeConditionControllerSaveSelectedRequest body) {
        DischargeConditionController bean = dischargeConditionControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DischargeConditionControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.DischargeConditionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dischargeConditionController/downloadAsExcel")
    public ResponseEntity<Void> apiDischargeconditioncontrollerDownloadasexcel(@RequestBody DischargeConditionControllerDownloadAsExcelRequest body) {
        DischargeConditionController bean = dischargeConditionControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DischargeConditionControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.DischargeConditionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dischargeConditionController/delete")
    public ResponseEntity<Void> apiDischargeconditioncontrollerDelete(@RequestBody DischargeConditionControllerDeleteRequest body) {
        DischargeConditionController bean = dischargeConditionControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DischargeConditionControllerDeleteRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.DischargeConditionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dischargeConditionController/prepareAdd")
    public ResponseEntity<Void> apiDischargeconditioncontrollerPrepareadd(@RequestBody DischargeConditionControllerPrepareAddRequest body) {
        DischargeConditionController bean = dischargeConditionControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DischargeConditionControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName) {}
}
