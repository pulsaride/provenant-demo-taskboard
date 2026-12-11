package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DoctorController;
import com.divudi.core.data.Title;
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
public class RhDoctorControllerEndpoints {

    private final ObjectProvider<DoctorController> doctorControllerProvider;

    public RhDoctorControllerEndpoints(ObjectProvider<DoctorController> doctorControllerProvider) {
        this.doctorControllerProvider = doctorControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/doctorController/title")
    public ResponseEntity<List<Map<String, String>>> apiDoctorcontrollerTitle() {
        DoctorController bean = doctorControllerProvider.getObject();
        var optionSource = bean.getTitle();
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

    // delegates to the retained backing bean com.divudi.bean.common.DoctorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorController/navigateToDoctorsExcludingConsultants")
    public ResponseEntity<Void> apiDoctorcontrollerNavigatetodoctorsexcludingconsultants() {
        DoctorController bean = doctorControllerProvider.getObject();
        bean.navigateToDoctorsExcludingConsultants();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorController/listDoctors")
    public ResponseEntity<Void> apiDoctorcontrollerListdoctors() {
        DoctorController bean = doctorControllerProvider.getObject();
        bean.listDoctors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorController/navigateToDoctorsIncludingConsultants")
    public ResponseEntity<Void> apiDoctorcontrollerNavigatetodoctorsincludingconsultants() {
        DoctorController bean = doctorControllerProvider.getObject();
        bean.navigateToDoctorsIncludingConsultants();
        return ResponseEntity.noContent().build();
    }
}
