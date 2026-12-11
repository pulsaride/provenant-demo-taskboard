package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.SessionController;

import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PaymentHandoverItem;
import com.divudi.adapters.out.legacy.core.facade.PaymentHandoverItemFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PaymentHandoverItemController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    PaymentHandoverItemFacade paymentHandoverItemFacade;

    private PaymentHandoverItemFacade getEjbFacade() {
        return paymentHandoverItemFacade;
    }

    public void save(PaymentHandoverItem phi) {
        if (phi == null) {
            return;
        }
        if (phi.getId() == null) {
            phi.setCreatedAt(new Date());
            phi.setCreater(sessionController.getLoggedUser());
            paymentHandoverItemFacade.create(phi);
        } else {
            paymentHandoverItemFacade.edit(phi);
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaymentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
