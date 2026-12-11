package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientEmailComposeController;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientEmailComposeControllerEndpoints {

    private final ObjectProvider<InpatientEmailComposeController> inpatientEmailComposeControllerProvider;

    public RhInpatientEmailComposeControllerEndpoints(ObjectProvider<InpatientEmailComposeController> inpatientEmailComposeControllerProvider) {
        this.inpatientEmailComposeControllerProvider = inpatientEmailComposeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientEmailComposeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientEmailComposeController/subject")
    public ResponseEntity<String> apiInpatientemailcomposecontrollerSubject() {
        InpatientEmailComposeController bean = inpatientEmailComposeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSubject());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientEmailComposeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientEmailComposeController/emailBody")
    public ResponseEntity<String> apiInpatientemailcomposecontrollerEmailbody() {
        InpatientEmailComposeController bean = inpatientEmailComposeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailBody());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientEmailComposeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientEmailComposeController/currentEncounterCreditCompany")
    public ResponseEntity<InpatientEmailComposeControllerCurrentEncounterCreditCompanyView> apiInpatientemailcomposecontrollerCurrentencountercreditcompany() {
        InpatientEmailComposeController bean = inpatientEmailComposeControllerProvider.getObject();
        return ResponseEntity.ok(toInpatientEmailComposeControllerCurrentEncounterCreditCompanyView(bean.getCurrentEncounterCreditCompany()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientEmailComposeControllerCurrentEncounterCreditCompanyView(InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView institution) {}

    private static InpatientEmailComposeControllerCurrentEncounterCreditCompanyView toInpatientEmailComposeControllerCurrentEncounterCreditCompanyView(EncounterCreditCompany source) {
        return source == null ? null : new InpatientEmailComposeControllerCurrentEncounterCreditCompanyView(source.getInstitution() == null ? null : toInpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView(source.getInstitution()));
    }

    public record InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView(String name) {}

    private static InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView toInpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView(Institution source) {
        return source == null ? null : new InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView(source.getName());
    }
}
