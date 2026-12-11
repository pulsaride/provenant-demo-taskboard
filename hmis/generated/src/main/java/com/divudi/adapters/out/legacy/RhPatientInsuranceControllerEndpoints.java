package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.PatientInsuranceController;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientInsurance;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientInsuranceControllerEndpoints {

    private final ObjectProvider<PatientInsuranceController> patientInsuranceControllerProvider;

    public RhPatientInsuranceControllerEndpoints(ObjectProvider<PatientInsuranceController> patientInsuranceControllerProvider) {
        this.patientInsuranceControllerProvider = patientInsuranceControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientInsuranceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInsuranceController/insuranceProfiles")
    public ResponseEntity<List<PatientInsuranceControllerInsuranceProfilesView>> apiPatientinsurancecontrollerInsuranceprofiles() {
        PatientInsuranceController bean = patientInsuranceControllerProvider.getObject();
        List<PatientInsurance> legacyItems = bean.getInsuranceProfiles();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientInsuranceControllerInsuranceProfilesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientInsuranceControllerInsuranceProfilesView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean active, @JsonInclude(JsonInclude.Include.NON_NULL) PatientInsuranceControllerInsuranceProfilesCreditCompanyView creditCompany, @JsonInclude(JsonInclude.Include.NON_NULL) Double creditLimit, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean expired, @JsonInclude(JsonInclude.Include.NON_NULL) String memberId, @JsonInclude(JsonInclude.Include.NON_NULL) String policyNo, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean primary, @JsonInclude(JsonInclude.Include.NON_NULL) String referenceNo, @JsonInclude(JsonInclude.Include.NON_NULL) String validFrom, @JsonInclude(JsonInclude.Include.NON_NULL) String validTo) {}

    private static PatientInsuranceControllerInsuranceProfilesView toPatientInsuranceControllerInsuranceProfilesView(PatientInsurance source) {
        return source == null ? null : new PatientInsuranceControllerInsuranceProfilesView(null, null, null, null, null, null, null, null, null, null);
    }

    public record PatientInsuranceControllerInsuranceProfilesCreditCompanyView(String name) {}

    private static PatientInsuranceControllerInsuranceProfilesCreditCompanyView toPatientInsuranceControllerInsuranceProfilesCreditCompanyView(Institution source) {
        return source == null ? null : new PatientInsuranceControllerInsuranceProfilesCreditCompanyView(source.getName());
    }
}
