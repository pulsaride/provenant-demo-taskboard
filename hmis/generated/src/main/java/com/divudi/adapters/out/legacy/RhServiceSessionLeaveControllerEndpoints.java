package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.ServiceSessionLeaveController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhServiceSessionLeaveControllerEndpoints {

    private final ObjectProvider<ServiceSessionLeaveController> serviceSessionLeaveControllerProvider;

    public RhServiceSessionLeaveControllerEndpoints(ObjectProvider<ServiceSessionLeaveController> serviceSessionLeaveControllerProvider) {
        this.serviceSessionLeaveControllerProvider = serviceSessionLeaveControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ServiceSessionLeaveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceSessionLeaveController/removeLeave")
    public ResponseEntity<Boolean> apiServicesessionleavecontrollerRemoveleave() {
        ServiceSessionLeaveController bean = serviceSessionLeaveControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRemoveLeave());
    }
}
