package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PatientDepositController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientDepositControllerEndpoints {

    private final ObjectProvider<PatientDepositController> patientDepositControllerProvider;

    public RhPatientDepositControllerEndpoints(ObjectProvider<PatientDepositController> patientDepositControllerProvider) {
        this.patientDepositControllerProvider = patientDepositControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientDepositController/navigateToAddNewPatientDeposit")
    public ResponseEntity<Void> apiPatientdepositcontrollerNavigatetoaddnewpatientdeposit() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        bean.navigateToAddNewPatientDeposit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPatientdepositcontrollerPatientdetailseditable() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositController/settlePatientDepositCancel")
    public ResponseEntity<Void> apiPatientdepositcontrollerSettlepatientdepositcancel() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        bean.settlePatientDepositCancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositController/clearDataForPatientDepositHistory")
    public ResponseEntity<Void> apiPatientdepositcontrollerCleardataforpatientdeposithistory() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        bean.clearDataForPatientDepositHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositController/navigateToNewPatientDepositCancel")
    public ResponseEntity<Void> apiPatientdepositcontrollerNavigatetonewpatientdepositcancel() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        bean.navigateToNewPatientDepositCancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositController/navigateToReturnPatientDeposit")
    public ResponseEntity<Void> apiPatientdepositcontrollerNavigatetoreturnpatientdeposit() {
        PatientDepositController bean = patientDepositControllerProvider.getObject();
        bean.navigateToReturnPatientDeposit();
        return ResponseEntity.noContent().build();
    }
}
