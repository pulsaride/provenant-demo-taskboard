package com.divudi.adapters.out.legacy.ws.channel;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.ext.Provider;
import java.io.IOException;

@Provider
public class CorsResponseFilter implements ContainerResponseFilter {

    // TODO(annotation: Override)
    public void filter(ContainerRequestContext requestContext, ContainerResponseContext responseContext) throws IOException {
        responseContext.getHeaders().add("Access-Control-Allow-Origin", "*");
        responseContext.getHeaders().add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        responseContext.getHeaders().add("Access-Control-Allow-Headers", "Content-Type, Authorization, Finance");
        responseContext.getHeaders().add("Access-Control-Max-Age", "3600");
        // Access-Control-Allow-Credentials is intentionally omitted: the REST API
        // authenticates via the custom Finance header (API key), not cookies. Sending
        // Allow-Credentials: true alongside Allow-Origin: * is invalid per the CORS
        // spec and was rejected by browsers anyway (issue #19867).
    }
}
