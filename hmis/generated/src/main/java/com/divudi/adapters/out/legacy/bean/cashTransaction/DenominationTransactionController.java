package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.cashTransaction.DenominationTransaction;
import com.divudi.adapters.out.legacy.core.facade.DenominationTransactionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DenominationTransactionController implements Serializable {

    public DenominationTransactionController() {
    }

    @Autowired
    @Lazy
    private DenominationTransactionFacade denominationTransactionFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Inject
    private SessionController sessionController;

    @Inject
    DenominationController denominationController;

    private DenominationTransaction selected;

    public DenominationTransactionFacade getDenominationTransactionFacade() {
        return denominationTransactionFacade;
    }

    public void setDenominationTransactionFacade(DenominationTransactionFacade denominationTransactionFacade) {
        this.denominationTransactionFacade = denominationTransactionFacade;
    }

    public DenominationTransaction getSelected() {
        return selected;
    }

    public void setSelected(DenominationTransaction selected) {
        this.selected = selected;
    }

    public void save() {
        save(selected);
        JsfUtil.addSuccessMessage("Denomination transaction created successfully.");
    }

    public void save(DenominationTransaction transaction) {
        if (transaction == null) {
            return;
        }
        if (transaction.getId() == null) {
            transaction.setCreatedAt(new Date());
            transaction.setCreater(sessionController.getLoggedUser());
            denominationTransactionFacade.create(transaction);
        } else {
            denominationTransactionFacade.edit(transaction);
        }
    }

    public List<DenominationTransaction> createDefaultDenominationTransaction() {
        List<DenominationTransaction> dts = new ArrayList<>();
        List<com.divudi.core.entity.cashTransaction.Denomination> denominations = denominationController.getDenominations();
        for (com.divudi.core.entity.cashTransaction.Denomination d : denominations) {
            DenominationTransaction dt = new DenominationTransaction();
            dt.setDenomination(d);
            dt.setPaymentMethod(PaymentMethod.Cash);
            dts.add(dt);
        }
        return dts;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DenominationTransactionConverter {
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
