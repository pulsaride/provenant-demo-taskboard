package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardProfessionalBillController;
import com.divudi.core.data.inward.InwardChargeType;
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
public class RhInwardProfessionalBillControllerEndpoints {

    private final ObjectProvider<InwardProfessionalBillController> inwardProfessionalBillControllerProvider;

    public RhInwardProfessionalBillControllerEndpoints(ObjectProvider<InwardProfessionalBillController> inwardProfessionalBillControllerProvider) {
        this.inwardProfessionalBillControllerProvider = inwardProfessionalBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromInpatientProfile")
    public ResponseEntity<Void> apiInwardprofessionalbillcontrollerNavigatetoaddestimatedprofessionalfeefrominpatientprofile() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        bean.navigateToAddEstimatedProfessionalFeeFromInpatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/professionalFeeCategoryOptions")
    public ResponseEntity<List<Map<String, String>>> apiInwardprofessionalbillcontrollerProfessionalfeecategoryoptions() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        var optionSource = bean.getProfessionalFeeCategoryOptions();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromMenu")
    public ResponseEntity<Void> apiInwardprofessionalbillcontrollerNavigatetoaddestimatedprofessionalfeefrommenu() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        bean.navigateToAddEstimatedProfessionalFeeFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/totalProfessionalFeesForEncounter")
    public ResponseEntity<Double> apiInwardprofessionalbillcontrollerTotalprofessionalfeesforencounter() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalProfessionalFeesForEncounter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/profFeePos")
    public ResponseEntity<Boolean> apiInwardprofessionalbillcontrollerProffeepos() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isProfFeePos());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/profFee5x5")
    public ResponseEntity<Boolean> apiInwardprofessionalbillcontrollerProffee5x5() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isProfFee5x5());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/feeCollectedByDoctorProfessionalPayment")
    public ResponseEntity<Boolean> apiInwardprofessionalbillcontrollerFeecollectedbydoctorprofessionalpayment() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFeeCollectedByDoctorProfessionalPayment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardProfessionalBillController/navigateToAddProfessionalFeesFromMenu")
    public ResponseEntity<Void> apiInwardprofessionalbillcontrollerNavigatetoaddprofessionalfeesfrommenu() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        bean.navigateToAddProfessionalFeesFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/profFeeA4")
    public ResponseEntity<Boolean> apiInwardprofessionalbillcontrollerProffeea4() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isProfFeeA4());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/freeOfChargeProfessionalPayment")
    public ResponseEntity<Boolean> apiInwardprofessionalbillcontrollerFreeofchargeprofessionalpayment() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFreeOfChargeProfessionalPayment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalBillController/totalSavedEstimatedProfessionalFeesForEncounter")
    public ResponseEntity<Double> apiInwardprofessionalbillcontrollerTotalsavedestimatedprofessionalfeesforencounter() {
        InwardProfessionalBillController bean = inwardProfessionalBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalSavedEstimatedProfessionalFeesForEncounter());
    }
}
