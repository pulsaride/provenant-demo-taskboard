package com.divudi;

import org.springframework.boot.web.servlet.ServletContextInitializer;
import org.springframework.boot.web.servlet.ServletListenerRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Registers the legacy servlets, filters and context listeners on the embedded container.
 * Engine-authored; the registered set is exactly the admitted declarations.
 */
@Configuration
public class ServletRegistrations {

    @Bean
    public ServletListenerRegistrationBean<com.divudi.bean.common.SessionController> listenerDisabled_com_divudi_bean_common_SessionController(com.divudi.bean.common.SessionController listener) {
        ServletListenerRegistrationBean<com.divudi.bean.common.SessionController> registration = new ServletListenerRegistrationBean<>(listener) {
            @Override
            protected String getDescription() {
                return "listener com.divudi.bean.common.SessionController (the legacy never registered it)";
            }
        };
        registration.setEnabled(false);
        return registration;
    }

    @Bean
    public ServletContextInitializer servletContextParameters() {
        return context -> {
        };
    }
}
