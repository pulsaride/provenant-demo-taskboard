package com.divudi.web.filter;

import com.divudi.bean.common.TwoFactorAuthController;
import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.FilterConfig;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class TwoFactorSetupGateFilter implements Filter {

    private static final Logger LOGGER = Logger.getLogger(TwoFactorSetupGateFilter.class.getName());

    private static final String SETUP_PAGE = "/user_authenticator.xhtml";

    // TODO(annotation: Override)
    public void init(FilterConfig filterConfig) {
    }

    // TODO(body: retention_calls_stubbed_member:isHeld)
    // TODO(annotation: Override)
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for doFilter — see lower::lir's module docs");
    }

    private static String pathOf(HttpServletRequest request) {
        String path = request.getServletPath() + (request.getPathInfo() == null ? "" : request.getPathInfo());
        return path.startsWith("/faces/") ? path.substring("/faces".length()) : path;
    }

    private static boolean isPageRequest(HttpServletRequest request) {
        String path = request.getServletPath() + (request.getPathInfo() == null ? "" : request.getPathInfo());
        return path.startsWith("/faces/") || path.endsWith(".xhtml");
    }

    private static boolean isAllowed(String path) {
        return (((SETUP_PAGE.equals(path) || "/index.xhtml".equals(path)) || "/logout.xhtml".equals(path)) || path.startsWith("/javax.faces.resource/")) || path.startsWith("/resources/");
    }

    // TODO(body: retention_unprovided_library_type)
    private static boolean isHeld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isHeld — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public void destroy() {
    }
}
