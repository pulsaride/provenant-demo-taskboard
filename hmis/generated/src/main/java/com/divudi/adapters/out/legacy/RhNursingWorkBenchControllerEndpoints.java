package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.NursingWorkBenchController;
import com.divudi.core.data.dto.PatientRoomDTO;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhNursingWorkBenchControllerEndpoints {

    private final ObjectProvider<NursingWorkBenchController> nursingWorkBenchControllerProvider;

    public RhNursingWorkBenchControllerEndpoints(ObjectProvider<NursingWorkBenchController> nursingWorkBenchControllerProvider) {
        this.nursingWorkBenchControllerProvider = nursingWorkBenchControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/nursingWorkBenchController/roomList")
    public ResponseEntity<List<NursingWorkBenchControllerRoomListView>> apiNursingworkbenchcontrollerRoomlist() {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        List<PatientRoomDTO> legacyItems = bean.getRoomList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toNursingWorkBenchControllerRoomListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record NursingWorkBenchControllerRoomListView(Long admissionId, String bhtNo, String currentRoomNo) {}

    private static NursingWorkBenchControllerRoomListView toNursingWorkBenchControllerRoomListView(PatientRoomDTO source) {
        return source == null ? null : new NursingWorkBenchControllerRoomListView(source.getAdmissionId(), source.getBhtNo(), source.getCurrentRoomNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/nursingWorkBenchController/selectAdmission")
    public ResponseEntity<Void> apiNursingworkbenchcontrollerSelectadmission(@RequestParam(name = "admissionId", required = true) Long admissionId) {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        bean.selectAdmission(admissionId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingWorkBenchController/navigateToBackNursingWorkBench")
    public ResponseEntity<Void> apiNursingworkbenchcontrollerNavigatetobacknursingworkbench() {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        bean.navigateToBackNursingWorkBench();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingWorkBenchController/navigateToNursingWorkBenchWithAdmission")
    public ResponseEntity<Void> apiNursingworkbenchcontrollerNavigatetonursingworkbenchwithadmission(@RequestParam(name = "admissionId", required = true) Long admissionId) {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        bean.navigateToNursingWorkBenchWithAdmission(admissionId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingWorkBenchController/navigatetoNursingWorkBench")
    public ResponseEntity<Void> apiNursingworkbenchcontrollerNavigatetonursingworkbench() {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        bean.navigatetoNursingWorkBench();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingWorkBenchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/nursingWorkBenchController/bhtList")
    public ResponseEntity<List<NursingWorkBenchControllerBhtListView>> apiNursingworkbenchcontrollerBhtlist() {
        NursingWorkBenchController bean = nursingWorkBenchControllerProvider.getObject();
        List<PatientRoomDTO> legacyItems = bean.getBhtList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toNursingWorkBenchControllerBhtListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record NursingWorkBenchControllerBhtListView(Long admissionId, String bhtNo, String currentRoomNo) {}

    private static NursingWorkBenchControllerBhtListView toNursingWorkBenchControllerBhtListView(PatientRoomDTO source) {
        return source == null ? null : new NursingWorkBenchControllerBhtListView(source.getAdmissionId(), source.getBhtNo(), source.getCurrentRoomNo());
    }
}
