package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.ProcedureController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProcedureControllerEndpoints {

    private final ObjectProvider<ProcedureController> procedureControllerProvider;

    public RhProcedureControllerEndpoints(ObjectProvider<ProcedureController> procedureControllerProvider) {
        this.procedureControllerProvider = procedureControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ProcedureController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/procedureController/downloadAsExcel")
    public ResponseEntity<Void> apiProcedurecontrollerDownloadasexcel(@RequestBody ProcedureControllerDownloadAsExcelRequest body) {
        ProcedureController bean = procedureControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProcedureControllerDownloadAsExcelRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.ProcedureController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/procedureController/navigateToManageProcedures")
    public ResponseEntity<Void> apiProcedurecontrollerNavigatetomanageprocedures() {
        ProcedureController bean = procedureControllerProvider.getObject();
        bean.navigateToManageProcedures();
        return ResponseEntity.noContent().build();
    }
}
