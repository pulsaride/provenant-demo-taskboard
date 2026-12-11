package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.StaffMappingController;
import com.divudi.domain.core.data.StaffMappingType;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffMappingControllerEndpoints {

    private final ObjectProvider<StaffMappingController> staffMappingControllerProvider;

    public RhStaffMappingControllerEndpoints(ObjectProvider<StaffMappingController> staffMappingControllerProvider) {
        this.staffMappingControllerProvider = staffMappingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffMappingController/fillMappings")
    public ResponseEntity<Void> apiStaffmappingcontrollerFillmappings(@RequestBody StaffMappingType body) {
        StaffMappingController bean = staffMappingControllerProvider.getObject();
        {
            var allowedOptions = bean.getMappingTypes();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setMappingType(body);
        bean.fillMappings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffMappingController/mappingTypes")
    public ResponseEntity<List<Map<String, String>>> apiStaffmappingcontrollerMappingtypes() {
        StaffMappingController bean = staffMappingControllerProvider.getObject();
        var optionSource = bean.getMappingTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffMappingController/mappingType")
    public ResponseEntity<StaffMappingType> apiStaffmappingcontrollerMappingtype() {
        StaffMappingController bean = staffMappingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMappingType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffMappingController/navigateToManageStaffMappings")
    public ResponseEntity<Void> apiStaffmappingcontrollerNavigatetomanagestaffmappings() {
        StaffMappingController bean = staffMappingControllerProvider.getObject();
        bean.navigateToManageStaffMappings();
        return ResponseEntity.noContent().build();
    }
}
