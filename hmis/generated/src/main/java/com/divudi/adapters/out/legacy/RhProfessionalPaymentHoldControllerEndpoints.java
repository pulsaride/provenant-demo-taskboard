package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.ProfessionalPaymentHoldController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProfessionalPaymentHoldControllerEndpoints {

    private final ObjectProvider<ProfessionalPaymentHoldController> professionalPaymentHoldControllerProvider;

    public RhProfessionalPaymentHoldControllerEndpoints(ObjectProvider<ProfessionalPaymentHoldController> professionalPaymentHoldControllerProvider) {
        this.professionalPaymentHoldControllerProvider = professionalPaymentHoldControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ProfessionalPaymentHoldController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/professionalPaymentHoldController/confirmHold")
    public ResponseEntity<Void> apiProfessionalpaymentholdcontrollerConfirmhold(@RequestBody ProfessionalPaymentHoldControllerConfirmHoldRequest body) {
        ProfessionalPaymentHoldController bean = professionalPaymentHoldControllerProvider.getObject();
        bean.getCurrentEncounter().setProfessionalPaymentsHoldNotes(body.currentEncounterProfessionalPaymentsHoldNotes());
        bean.confirmHold();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProfessionalPaymentHoldControllerConfirmHoldRequest(String currentEncounterProfessionalPaymentsHoldNotes) {}

    // delegates to the retained backing bean com.divudi.bean.inward.ProfessionalPaymentHoldController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/professionalPaymentHoldController/releaseHold")
    public ResponseEntity<Void> apiProfessionalpaymentholdcontrollerReleasehold(@RequestBody ProfessionalPaymentHoldControllerReleaseHoldRequest body) {
        ProfessionalPaymentHoldController bean = professionalPaymentHoldControllerProvider.getObject();
        bean.getCurrentEncounter().setProfessionalPaymentsHoldNotes(body.currentEncounterProfessionalPaymentsHoldNotes());
        bean.releaseHold();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ProfessionalPaymentHoldControllerReleaseHoldRequest(String currentEncounterProfessionalPaymentsHoldNotes) {}
}
