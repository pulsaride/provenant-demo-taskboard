package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.CategoryType;
import com.divudi.core.entity.inward.SurgeryType;
import com.divudi.adapters.out.legacy.core.facade.SurgeryTypeFacade;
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

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class SurgeryTypeController implements Serializable {

    public SurgeryTypeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private SurgeryTypeFacade ejbFacade;

    List<SurgeryType> selectedItems;

    private SurgeryType current;

    private List<SurgeryType> items = null;

    String selectText = "";

    public List<SurgeryType> getSelectedItems() {
        String jpql
                = "SELECT c FROM SurgeryType c "
                + "WHERE c.retired = false "
                + "AND UPPER(c.name) LIKE :q "
                + "ORDER BY c.name";

        String q = getSelectText() == null ? "" : getSelectText().trim().toUpperCase();

        Map<String, Object> params = new HashMap<>();
        params.put("q", "%" + q + "%");

        selectedItems = getFacade().findByJpql(jpql, params);
        return selectedItems;
    }

    public void prepareAdd() {
        current = new SurgeryType();
    }

    public void setSelectedItems(List<SurgeryType> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCategoryType(CategoryType.SURGERY_TYPE);
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SurgeryTypeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(SurgeryTypeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public SurgeryType getCurrent() {
        if (current == null) {
            current = new SurgeryType();
        }
        return current;
    }

    public void setCurrent(SurgeryType current) {
        this.current = current;
    }

    public void delete() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }

        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Cannot delete an unsaved Surgery Type");
            current = null;
            return;
        }

        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetirer(getSessionController().getLoggedUser());
        getFacade().edit(current);
        JsfUtil.addSuccessMessage("Deleted Successfully");

        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private SurgeryTypeFacade getFacade() {
        return ejbFacade;
    }

    public List<SurgeryType> getItems() {
        if (items == null) {
            String sql = "SELECT i FROM SurgeryType i where i.retired=false  order by i.name";
            items = getEjbFacade().findByJpql(sql);
        }
        return items;
    }

    public List<SurgeryType> completeSurgeryType(String qry) {
        String q = (qry == null ? "" : qry.trim().toUpperCase());

        String jpql = "SELECT c FROM SurgeryType c "
                + "WHERE c.retired = false "
                + "AND UPPER(c.name) LIKE :q "
                + "ORDER BY c.name";

        Map<String, Object> params = new HashMap<>();
        params.put("q", "%" + q + "%");

        return getFacade().findByJpql(jpql, params);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SurgeryTypeControllerConverter {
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
