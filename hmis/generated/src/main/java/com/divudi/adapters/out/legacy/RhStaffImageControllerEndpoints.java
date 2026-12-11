package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffImageController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffImageControllerEndpoints {

    private final ObjectProvider<StaffImageController> staffImageControllerProvider;

    public RhStaffImageControllerEndpoints(ObjectProvider<StaffImageController> staffImageControllerProvider) {
        this.staffImageControllerProvider = staffImageControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffImageController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/staffImageController/removeSignature")
    public ResponseEntity<Void> apiStaffimagecontrollerRemovesignature() {
        StaffImageController bean = staffImageControllerProvider.getObject();
        bean.removeSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffImageController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/staffImageController/uploadSignature")
    public ResponseEntity<Void> apiStaffimagecontrollerUploadsignature() {
        StaffImageController bean = staffImageControllerProvider.getObject();
        bean.uploadSignature();
        return ResponseEntity.noContent().build();
    }
}
