package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffAmendmentFormController;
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
public class RhStaffAmendmentFormControllerEndpoints {

    private final ObjectProvider<StaffAmendmentFormController> staffAmendmentFormControllerProvider;

    public RhStaffAmendmentFormControllerEndpoints(ObjectProvider<StaffAmendmentFormController> staffAmendmentFormControllerProvider) {
        this.staffAmendmentFormControllerProvider = staffAmendmentFormControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAmendmentFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAmendmentFormController/fromDate")
    public ResponseEntity<Date> apiStaffamendmentformcontrollerFromdate() {
        StaffAmendmentFormController bean = staffAmendmentFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAmendmentFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAmendmentFormController/toDate")
    public ResponseEntity<Date> apiStaffamendmentformcontrollerTodate() {
        StaffAmendmentFormController bean = staffAmendmentFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffAmendmentFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffAmendmentFormController/toShifts")
    public ResponseEntity<List<Map<String, String>>> apiStaffamendmentformcontrollerToshifts() {
        StaffAmendmentFormController bean = staffAmendmentFormControllerProvider.getObject();
        var optionSource = bean.getToShifts();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ShiftEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
