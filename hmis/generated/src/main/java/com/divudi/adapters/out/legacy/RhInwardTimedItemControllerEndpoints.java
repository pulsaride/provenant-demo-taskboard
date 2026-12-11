package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardTimedItemController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardTimedItemControllerEndpoints {

    private final ObjectProvider<InwardTimedItemController> inwardTimedItemControllerProvider;

    public RhInwardTimedItemControllerEndpoints(ObjectProvider<InwardTimedItemController> inwardTimedItemControllerProvider) {
        this.inwardTimedItemControllerProvider = inwardTimedItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardTimedItemController/toDate")
    public ResponseEntity<Date> apiInwardtimeditemcontrollerTodate() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardTimedItemController/navigateToAddInwardTimedServicesFromMenu")
    public ResponseEntity<Void> apiInwardtimeditemcontrollerNavigatetoaddinwardtimedservicesfrommenu() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        bean.navigateToAddInwardTimedServicesFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardTimedItemController/total")
    public ResponseEntity<Double> apiInwardtimeditemcontrollerTotal() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardTimedItemController/navigateToAddInwardTimedServiceForTheatreFromMenu")
    public ResponseEntity<Void> apiInwardtimeditemcontrollerNavigatetoaddinwardtimedservicefortheatrefrommenu() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        bean.navigateToAddInwardTimedServiceForTheatreFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardTimedItemController/makeNull")
    public ResponseEntity<Void> apiInwardtimeditemcontrollerMakenull() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardTimedItemController/totalMins")
    public ResponseEntity<Double> apiInwardtimeditemcontrollerTotalmins() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalMins());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardTimedItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardTimedItemController/frmDate")
    public ResponseEntity<Date> apiInwardtimeditemcontrollerFrmdate() {
        InwardTimedItemController bean = inwardTimedItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFrmDate());
    }
}
