package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.RouteController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRouteControllerEndpoints {

    private final ObjectProvider<RouteController> routeControllerProvider;

    public RhRouteControllerEndpoints(ObjectProvider<RouteController> routeControllerProvider) {
        this.routeControllerProvider = routeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.RouteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/routeController/toListRoutes")
    public ResponseEntity<Void> apiRoutecontrollerTolistroutes() {
        RouteController bean = routeControllerProvider.getObject();
        bean.toListRoutes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RouteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/routeController/toAddNewRoute")
    public ResponseEntity<Void> apiRoutecontrollerToaddnewroute() {
        RouteController bean = routeControllerProvider.getObject();
        bean.toAddNewRoute();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RouteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/routeController/toEditRoute")
    public ResponseEntity<Void> apiRoutecontrollerToeditroute() {
        RouteController bean = routeControllerProvider.getObject();
        bean.toEditRoute();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RouteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/routeController/manageRoutes")
    public ResponseEntity<Void> apiRoutecontrollerManageroutes() {
        RouteController bean = routeControllerProvider.getObject();
        bean.manageRoutes();
        return ResponseEntity.noContent().build();
    }
}
