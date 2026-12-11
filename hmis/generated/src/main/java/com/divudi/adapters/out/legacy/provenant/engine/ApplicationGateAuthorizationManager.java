package com.divudi.adapters.out.legacy.provenant.engine;

import java.util.function.BooleanSupplier;
import java.util.function.Supplier;
import org.springframework.security.authorization.AuthorizationDecision;
import org.springframework.security.authorization.AuthorizationManager;
import org.springframework.security.authorization.AuthorizationResult;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.access.intercept.RequestAuthorizationContext;

/**
 * The legacy application's own gate on its views (RFC-057): a request is
 * granted exactly when the retained beans, called as written, say so. No
 * identity is read and none is established. A denied request, and a gate that
 * throws, get the chain's existing answer.
 */
public final class ApplicationGateAuthorizationManager implements AuthorizationManager<RequestAuthorizationContext> {

    private final BooleanSupplier gate;

    public ApplicationGateAuthorizationManager(BooleanSupplier gate) {
        this.gate = gate;
    }

    @Override
    public AuthorizationResult authorize(Supplier<? extends Authentication> authentication,
            RequestAuthorizationContext context) {
        boolean granted;
        try {
            granted = gate.getAsBoolean();
        } catch (RuntimeException e) {
            granted = false;
        }
        return new AuthorizationDecision(granted);
    }
}
