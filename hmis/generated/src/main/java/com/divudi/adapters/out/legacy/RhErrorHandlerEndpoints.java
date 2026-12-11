package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ErrorHandler;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhErrorHandlerEndpoints {

    private final ObjectProvider<ErrorHandler> errorHandlerProvider;

    public RhErrorHandlerEndpoints(ObjectProvider<ErrorHandler> errorHandlerProvider) {
        this.errorHandlerProvider = errorHandlerProvider;
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/errorHandler/message -> com.divudi.bean.common.ErrorHandler.getMessage)
    @GetMapping("/api/errorHandler/message")
    public ResponseEntity<?> apiErrorhandlerMessage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/errorHandler/message (served_getter_body_stubbed)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/errorHandler/stackTrace -> com.divudi.bean.common.ErrorHandler.getStackTrace)
    @GetMapping("/api/errorHandler/stackTrace")
    public ResponseEntity<?> apiErrorhandlerStacktrace() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/errorHandler/stackTrace (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.common.ErrorHandler (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/errorHandler/errorTimeWithTimezone")
    public ResponseEntity<String> apiErrorhandlerErrortimewithtimezone() {
        ErrorHandler bean = errorHandlerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorTimeWithTimezone());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/errorHandler/requestURI -> com.divudi.bean.common.ErrorHandler.getRequestURI)
    @GetMapping("/api/errorHandler/requestURI")
    public ResponseEntity<?> apiErrorhandlerRequesturi() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/errorHandler/requestURI (served_getter_body_stubbed)");
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/errorHandler/exceptionType -> com.divudi.bean.common.ErrorHandler.getExceptionType)
    @GetMapping("/api/errorHandler/exceptionType")
    public ResponseEntity<?> apiErrorhandlerExceptiontype() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/errorHandler/exceptionType (served_getter_body_stubbed)");
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/errorHandler/statusCode -> com.divudi.bean.common.ErrorHandler.getStatusCode)
    @GetMapping("/api/errorHandler/statusCode")
    public ResponseEntity<?> apiErrorhandlerStatuscode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/errorHandler/statusCode (served_getter_body_stubbed)");
    }
}
