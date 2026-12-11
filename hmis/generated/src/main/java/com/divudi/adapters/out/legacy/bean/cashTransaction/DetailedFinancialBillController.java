package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.cashTransaction.DetailedFinancialBill;
import com.divudi.adapters.out.legacy.core.facade.DetailedFinancialBillFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DetailedFinancialBillController implements Serializable {

    public DetailedFinancialBillController() {
    }

    @Autowired
    @Lazy
    private DetailedFinancialBillFacade detailedFinancialBillFacade;

    @Inject
    private SessionController sessionController;

    private DetailedFinancialBill selected;

    public DetailedFinancialBillFacade getDetailedFinancialBillFacade() {
        return detailedFinancialBillFacade;
    }

    public void setDetailedFinancialBillFacade(DetailedFinancialBillFacade detailedFinancialBillFacade) {
        this.detailedFinancialBillFacade = detailedFinancialBillFacade;
    }

    public DetailedFinancialBill getSelected() {
        return selected;
    }

    public void setSelected(DetailedFinancialBill selected) {
        this.selected = selected;
    }

    public void save() {
        save(selected);
        JsfUtil.addSuccessMessage("Financial bill details saved successfully.");
    }

    public void save(DetailedFinancialBill financialBill) {
        if (financialBill == null) {
            JsfUtil.addErrorMessage("No financial bill details to save.");
            return;
        }
        if (financialBill.getId() == null) {
            financialBill.setCreatedAt(new Date());
            financialBill.setCreater(sessionController.getLoggedUser());
            detailedFinancialBillFacade.create(financialBill);
            JsfUtil.addSuccessMessage("Financial bill created successfully.");
        } else {
            detailedFinancialBillFacade.edit(financialBill);
            JsfUtil.addSuccessMessage("Financial bill updated successfully.");
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DetailedFinancialBillConverter {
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
