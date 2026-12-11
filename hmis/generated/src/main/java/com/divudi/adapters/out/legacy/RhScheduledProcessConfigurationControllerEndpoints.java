package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.ScheduledProcessConfigurationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhScheduledProcessConfigurationControllerEndpoints {

    private final ObjectProvider<ScheduledProcessConfigurationController> scheduledProcessConfigurationControllerProvider;

    public RhScheduledProcessConfigurationControllerEndpoints(ObjectProvider<ScheduledProcessConfigurationController> scheduledProcessConfigurationControllerProvider) {
        this.scheduledProcessConfigurationControllerProvider = scheduledProcessConfigurationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.ScheduledProcessConfigurationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/scheduledProcessConfigurationController/navigateToManageScheduledProcessConfigurations")
    public ResponseEntity<Void> apiScheduledprocessconfigurationcontrollerNavigatetomanagescheduledprocessconfigurations() {
        ScheduledProcessConfigurationController bean = scheduledProcessConfigurationControllerProvider.getObject();
        bean.navigateToManageScheduledProcessConfigurations();
        return ResponseEntity.noContent().build();
    }
}
