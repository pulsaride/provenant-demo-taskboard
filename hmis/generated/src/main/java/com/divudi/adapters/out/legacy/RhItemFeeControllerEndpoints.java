package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ItemFeeController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhItemFeeControllerEndpoints {

    private final ObjectProvider<ItemFeeController> itemFeeControllerProvider;

    public RhItemFeeControllerEndpoints(ObjectProvider<ItemFeeController> itemFeeControllerProvider) {
        this.itemFeeControllerProvider = itemFeeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemFeeController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiItemfeecontrollerInstitutiondepatrments() {
        ItemFeeController bean = itemFeeControllerProvider.getObject();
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
}
