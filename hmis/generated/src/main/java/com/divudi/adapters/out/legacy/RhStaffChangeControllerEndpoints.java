package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffChangeController;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffChangeControllerEndpoints {

    private final ObjectProvider<StaffChangeController> staffChangeControllerProvider;

    public RhStaffChangeControllerEndpoints(ObjectProvider<StaffChangeController> staffChangeControllerProvider) {
        this.staffChangeControllerProvider = staffChangeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffChangeController/fromDate")
    public ResponseEntity<Date> apiStaffchangecontrollerFromdate() {
        StaffChangeController bean = staffChangeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffChangeController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiStaffchangecontrollerInstitutiondepatrments() {
        StaffChangeController bean = staffChangeControllerProvider.getObject();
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
