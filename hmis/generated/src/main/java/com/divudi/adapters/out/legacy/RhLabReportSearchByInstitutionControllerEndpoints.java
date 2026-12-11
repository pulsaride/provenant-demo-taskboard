package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.LabReportSearchByInstitutionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLabReportSearchByInstitutionControllerEndpoints {

    private final ObjectProvider<LabReportSearchByInstitutionController> labReportSearchByInstitutionControllerProvider;

    public RhLabReportSearchByInstitutionControllerEndpoints(ObjectProvider<LabReportSearchByInstitutionController> labReportSearchByInstitutionControllerProvider) {
        this.labReportSearchByInstitutionControllerProvider = labReportSearchByInstitutionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByInstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labReportSearchByInstitutionController/navigatToReportLabHandOverByDateSummery")
    public ResponseEntity<Void> apiLabreportsearchbyinstitutioncontrollerNavigattoreportlabhandoverbydatesummery() {
        LabReportSearchByInstitutionController bean = labReportSearchByInstitutionControllerProvider.getObject();
        bean.navigatToReportLabHandOverByDateSummery();
        return ResponseEntity.noContent().build();
    }
}
