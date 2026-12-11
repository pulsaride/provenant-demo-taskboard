package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ConfigOptionApplicationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhConfigOptionApplicationControllerEndpoints {

    private final ObjectProvider<ConfigOptionApplicationController> configOptionApplicationControllerProvider;

    public RhConfigOptionApplicationControllerEndpoints(ObjectProvider<ConfigOptionApplicationController> configOptionApplicationControllerProvider) {
        this.configOptionApplicationControllerProvider = configOptionApplicationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionApplicationController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @PostMapping("/api/configOptionApplicationController/loadApplicationOptions")
    public ResponseEntity<Void> apiConfigoptionapplicationcontrollerLoadapplicationoptions() {
        ConfigOptionApplicationController bean = configOptionApplicationControllerProvider.getObject();
        bean.loadApplicationOptions();
        return ResponseEntity.noContent().build();
    }
}
