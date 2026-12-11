package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.TheatreDashboardController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTheatreDashboardControllerEndpoints {

    private final ObjectProvider<TheatreDashboardController> theatreDashboardControllerProvider;

    public RhTheatreDashboardControllerEndpoints(ObjectProvider<TheatreDashboardController> theatreDashboardControllerProvider) {
        this.theatreDashboardControllerProvider = theatreDashboardControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TheatreDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/theatreDashboardController/navigateToTheatreDashboard")
    public ResponseEntity<Void> apiTheatredashboardcontrollerNavigatetotheatredashboard() {
        TheatreDashboardController bean = theatreDashboardControllerProvider.getObject();
        bean.navigateToTheatreDashboard();
        return ResponseEntity.noContent().build();
    }
}
