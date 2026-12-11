package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.ProfessionalFeeHoldController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhProfessionalFeeHoldControllerEndpoints {

    private final ObjectProvider<ProfessionalFeeHoldController> professionalFeeHoldControllerProvider;

    public RhProfessionalFeeHoldControllerEndpoints(ObjectProvider<ProfessionalFeeHoldController> professionalFeeHoldControllerProvider) {
        this.professionalFeeHoldControllerProvider = professionalFeeHoldControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ProfessionalFeeHoldController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/professionalFeeHoldController/releaseHoldSelected")
    public ResponseEntity<Void> apiProfessionalfeeholdcontrollerReleaseholdselected(@RequestBody String body) {
        ProfessionalFeeHoldController bean = professionalFeeHoldControllerProvider.getObject();
        bean.setHoldNotes(body);
        bean.releaseHoldSelected();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ProfessionalFeeHoldController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/professionalFeeHoldController/holdNotes")
    public ResponseEntity<String> apiProfessionalfeeholdcontrollerHoldnotes() {
        ProfessionalFeeHoldController bean = professionalFeeHoldControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHoldNotes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ProfessionalFeeHoldController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/professionalFeeHoldController/holdSelected")
    public ResponseEntity<Void> apiProfessionalfeeholdcontrollerHoldselected(@RequestBody String body) {
        ProfessionalFeeHoldController bean = professionalFeeHoldControllerProvider.getObject();
        bean.setHoldNotes(body);
        bean.holdSelected();
        return ResponseEntity.noContent().build();
    }
}
