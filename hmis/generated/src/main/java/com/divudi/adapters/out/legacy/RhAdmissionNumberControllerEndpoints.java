package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionNumberController;
import com.divudi.core.entity.inward.AdmissionNumber;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdmissionNumberControllerEndpoints {

    private final ObjectProvider<AdmissionNumberController> admissionNumberControllerProvider;

    public RhAdmissionNumberControllerEndpoints(ObjectProvider<AdmissionNumberController> admissionNumberControllerProvider) {
        this.admissionNumberControllerProvider = admissionNumberControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionNumberController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionNumberController/selected")
    public ResponseEntity<AdmissionNumberControllerSelectedView> apiAdmissionnumbercontrollerSelected() {
        AdmissionNumberController bean = admissionNumberControllerProvider.getObject();
        return ResponseEntity.ok(toAdmissionNumberControllerSelectedView(bean.getSelected()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionNumberControllerSelectedView(Long lastAdmissionNumber) {}

    private static AdmissionNumberControllerSelectedView toAdmissionNumberControllerSelectedView(AdmissionNumber source) {
        return source == null ? null : new AdmissionNumberControllerSelectedView(source.getLastAdmissionNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionNumberController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionNumberController/navigateToManageAdmissionNumbers")
    public ResponseEntity<Void> apiAdmissionnumbercontrollerNavigatetomanageadmissionnumbers() {
        AdmissionNumberController bean = admissionNumberControllerProvider.getObject();
        bean.navigateToManageAdmissionNumbers();
        return ResponseEntity.noContent().build();
    }
}
