package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Component;

import java.time.ZonedDateTime;

@Component
public class ApplicationStartupTimeService {

    private ZonedDateTime startupTime;

    // TODO(param_annotation: ignored: Observes, cdi_not_mapped)
    // TODO(param_annotation: ignored: Initialized, cdi_not_mapped)
    public void init(Object ignored) {
        startupTime = ZonedDateTime.now();
    }

    public ZonedDateTime getStartupTime() {
        return startupTime;
    }
}
