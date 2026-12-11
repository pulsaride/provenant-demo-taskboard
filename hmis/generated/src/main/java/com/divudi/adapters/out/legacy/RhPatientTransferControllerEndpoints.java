package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.PatientTransferController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientTransferControllerEndpoints {

    private final ObjectProvider<PatientTransferController> patientTransferControllerProvider;

    public RhPatientTransferControllerEndpoints(ObjectProvider<PatientTransferController> patientTransferControllerProvider) {
        this.patientTransferControllerProvider = patientTransferControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientTransferController/navigateToTheatreAccept")
    public ResponseEntity<Void> apiPatienttransfercontrollerNavigatetotheatreaccept() {
        PatientTransferController bean = patientTransferControllerProvider.getObject();
        bean.navigateToTheatreAccept();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientTransferController/navigateToInitiateTransfer")
    public ResponseEntity<Void> apiPatienttransfercontrollerNavigatetoinitiatetransfer() {
        PatientTransferController bean = patientTransferControllerProvider.getObject();
        bean.navigateToInitiateTransfer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientTransferController/navigateToPatientAccept")
    public ResponseEntity<Void> apiPatienttransfercontrollerNavigatetopatientaccept() {
        PatientTransferController bean = patientTransferControllerProvider.getObject();
        bean.navigateToPatientAccept();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientTransferController/notes")
    public ResponseEntity<String> apiPatienttransfercontrollerNotes() {
        PatientTransferController bean = patientTransferControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNotes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientTransferController/theatreRoomsForCurrentInstitution")
    public ResponseEntity<List<Map<String, String>>> apiPatienttransfercontrollerTheatreroomsforcurrentinstitution() {
        PatientTransferController bean = patientTransferControllerProvider.getObject();
        var optionSource = bean.getTheatreRoomsForCurrentInstitution();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", RoomFacilityChargeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
