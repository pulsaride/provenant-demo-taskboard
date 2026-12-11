package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.MedicalPackageItemFeeController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMedicalPackageItemFeeControllerEndpoints {

    private final ObjectProvider<MedicalPackageItemFeeController> medicalPackageItemFeeControllerProvider;

    public RhMedicalPackageItemFeeControllerEndpoints(ObjectProvider<MedicalPackageItemFeeController> medicalPackageItemFeeControllerProvider) {
        this.medicalPackageItemFeeControllerProvider = medicalPackageItemFeeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.MedicalPackageItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicalPackageItemFeeController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiMedicalpackageitemfeecontrollerInstitutiondepatrments() {
        MedicalPackageItemFeeController bean = medicalPackageItemFeeControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.MedicalPackageItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicalPackageItemFeeController/total")
    public ResponseEntity<Double> apiMedicalpackageitemfeecontrollerTotal() {
        MedicalPackageItemFeeController bean = medicalPackageItemFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }
}
