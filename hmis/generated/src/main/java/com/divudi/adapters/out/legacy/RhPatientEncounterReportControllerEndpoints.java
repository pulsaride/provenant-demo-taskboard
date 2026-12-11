package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.PatientEncounterReportController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientEncounterReportControllerEndpoints {

    private final ObjectProvider<PatientEncounterReportController> patientEncounterReportControllerProvider;

    public RhPatientEncounterReportControllerEndpoints(ObjectProvider<PatientEncounterReportController> patientEncounterReportControllerProvider) {
        this.patientEncounterReportControllerProvider = patientEncounterReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientEncounterReportController/selectAllBillItems")
    public ResponseEntity<Void> apiPatientencounterreportcontrollerSelectallbillitems() {
        PatientEncounterReportController bean = patientEncounterReportControllerProvider.getObject();
        bean.selectAllBillItems();
        return ResponseEntity.noContent().build();
    }
}
