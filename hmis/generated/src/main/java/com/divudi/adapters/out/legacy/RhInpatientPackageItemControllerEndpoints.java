package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientPackageItemController;
import com.divudi.domain.core.data.inward.InpatientPackageComponentType;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientPackageItemControllerEndpoints {

    private final ObjectProvider<InpatientPackageItemController> inpatientPackageItemControllerProvider;

    public RhInpatientPackageItemControllerEndpoints(ObjectProvider<InpatientPackageItemController> inpatientPackageItemControllerProvider) {
        this.inpatientPackageItemControllerProvider = inpatientPackageItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPackageItemController/componentTypes")
    public ResponseEntity<List<Map<String, String>>> apiInpatientpackageitemcontrollerComponenttypes() {
        InpatientPackageItemController bean = inpatientPackageItemControllerProvider.getObject();
        var optionSource = bean.getComponentTypes();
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
}
