package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabCombinedWorksheetController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLabCombinedWorksheetControllerEndpoints {

    private final ObjectProvider<LabCombinedWorksheetController> labCombinedWorksheetControllerProvider;

    public RhLabCombinedWorksheetControllerEndpoints(ObjectProvider<LabCombinedWorksheetController> labCombinedWorksheetControllerProvider) {
        this.labCombinedWorksheetControllerProvider = labCombinedWorksheetControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabCombinedWorksheetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/labCombinedWorksheetController/processCombinedWorksheet")
    public ResponseEntity<Void> apiLabcombinedworksheetcontrollerProcesscombinedworksheet() {
        LabCombinedWorksheetController bean = labCombinedWorksheetControllerProvider.getObject();
        bean.processCombinedWorksheet();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabCombinedWorksheetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/labCombinedWorksheetController/clear")
    public ResponseEntity<Void> apiLabcombinedworksheetcontrollerClear() {
        LabCombinedWorksheetController bean = labCombinedWorksheetControllerProvider.getObject();
        bean.clear();
        return ResponseEntity.noContent().build();
    }
}
