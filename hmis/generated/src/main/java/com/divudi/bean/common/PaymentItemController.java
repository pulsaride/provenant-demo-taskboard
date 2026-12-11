package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.PaymentItem;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.PaymentItemFacade;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class PaymentItemController implements Serializable {

    public PaymentItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PaymentItemFacade ejbFacade;

    List<PaymentItem> selectedItems;

    private PaymentItem current;

    private List<PaymentItem> items = null;

    public String navigateToManagePaymentItems() {
        return "/admin/items/payment_items.xhtml?faces-redirect=true";
    }

    public void prepareAdd() {
        current = new PaymentItem();
    }

    public void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter Name");
            return;
        }

        if (current.getPrintName() == null || current.getPrintName().trim().isEmpty()) {
            current.setPrintName(current.getName());
        }

        if (current.getFullName() == null || current.getFullName().trim().isEmpty()) {
            current.setFullName(current.getName());
        }

        if (current.getCode() == null || current.getCode().trim().isEmpty()) {
            String n = current.getName().replaceAll("\\s+", "").toUpperCase();
            n = n + "0000";
            current.setCode(n.substring(0, 4));
        }

        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("cd", current.getCode().toUpperCase());
        String jpql = "select p from PaymentItem p where p.retired=:ret and upper(p.code)=:cd";
        PaymentItem dup = getFacade().findFirstByJpql(jpql, params);
        if (dup != null && (current.getId() == null || !dup.getId().equals(current.getId()))) {
            JsfUtil.addErrorMessage("Duplicate code");
            return;
        }

        if (getCurrent().getId() != null) {
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(getCurrent());
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public PaymentItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public PaymentItem getCurrent() {
        if (current == null) {
            current = new PaymentItem();
        }
        return current;
    }

    public void setCurrent(PaymentItem current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private PaymentItemFacade getFacade() {
        return ejbFacade;
    }

    public List<PaymentItem> getItems() {
        if (items == null) {
            String sql = "select p from PaymentItem p where p.retired=false order by p.name";
            items = getFacade().findByJpql(sql);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaymentItemControllerConverter {

        public PaymentItemControllerConverter() {
        }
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
