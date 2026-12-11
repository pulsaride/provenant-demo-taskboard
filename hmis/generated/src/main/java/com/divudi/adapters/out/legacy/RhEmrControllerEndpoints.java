package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.emr.EmrController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhEmrControllerEndpoints {

    private final ObjectProvider<EmrController> emrControllerProvider;

    public RhEmrControllerEndpoints(ObjectProvider<EmrController> emrControllerProvider) {
        this.emrControllerProvider = emrControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.emr.EmrController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emrController/navigateToClinicalQueue")
    public ResponseEntity<Void> apiEmrcontrollerNavigatetoclinicalqueue() {
        EmrController bean = emrControllerProvider.getObject();
        bean.navigateToClinicalQueue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.EmrController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emrController/navigateToClinicalReportsIndex")
    public ResponseEntity<Void> apiEmrcontrollerNavigatetoclinicalreportsindex() {
        EmrController bean = emrControllerProvider.getObject();
        bean.navigateToClinicalReportsIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.EmrController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emrController/navigateToEmrAdmin")
    public ResponseEntity<Void> apiEmrcontrollerNavigatetoemradmin() {
        EmrController bean = emrControllerProvider.getObject();
        bean.navigateToEmrAdmin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.EmrController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emrController/navigateToSettings")
    public ResponseEntity<Void> apiEmrcontrollerNavigatetosettings() {
        EmrController bean = emrControllerProvider.getObject();
        bean.navigateToSettings();
        return ResponseEntity.noContent().build();
    }
}
