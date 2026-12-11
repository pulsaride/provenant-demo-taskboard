package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Named;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Named
@RequestScope
public class ErrorHandler implements Serializable {

    public ErrorHandler() {
        this.errorTime = LocalDateTime.now();
    }

    private final LocalDateTime errorTime;

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestMap)
    public String getStatusCode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStatusCode — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestMap)
    public String getExceptionType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getExceptionType — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestMap)
    public String getMessage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getMessage — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestMap)
    public String getRequestURI() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRequestURI — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestMap)
    public String getException() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getException — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:appendStackTrace)
    public String getStackTrace() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStackTrace — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendStackTrace(Throwable t, StringBuilder sb) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendStackTrace — see lower::lir's module docs");
    }

    public String getErrorTime() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        return errorTime.format(formatter);
    }

    public String getErrorTimeWithTimezone() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        return errorTime.format(formatter) + " (Server Time)";
    }
}
