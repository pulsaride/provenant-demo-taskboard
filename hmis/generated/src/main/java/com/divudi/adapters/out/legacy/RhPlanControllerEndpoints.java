package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.PlanController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPlanControllerEndpoints {

    private final ObjectProvider<PlanController> planControllerProvider;

    public RhPlanControllerEndpoints(ObjectProvider<PlanController> planControllerProvider) {
        this.planControllerProvider = planControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PlanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/planController/delete")
    public ResponseEntity<Void> apiPlancontrollerDelete(@RequestBody PlanControllerDeleteRequest body) {
        PlanController bean = planControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PlanControllerDeleteRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.PlanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/planController/prepareAdd")
    public ResponseEntity<Void> apiPlancontrollerPrepareadd(@RequestBody PlanControllerPrepareAddRequest body) {
        PlanController bean = planControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PlanControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.PlanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/planController/navigateToManagePlans")
    public ResponseEntity<Void> apiPlancontrollerNavigatetomanageplans() {
        PlanController bean = planControllerProvider.getObject();
        bean.navigateToManagePlans();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PlanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/planController/downloadAsExcel")
    public ResponseEntity<Void> apiPlancontrollerDownloadasexcel(@RequestBody PlanControllerDownloadAsExcelRequest body) {
        PlanController bean = planControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PlanControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.PlanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/planController/saveSelected")
    public ResponseEntity<Void> apiPlancontrollerSaveselected(@RequestBody PlanControllerSaveSelectedRequest body) {
        PlanController bean = planControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PlanControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName) {}
}
