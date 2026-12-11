package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemType;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemTypeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmaceuticalItemTypeController implements Serializable {

    public PharmaceuticalItemTypeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PharmaceuticalItemTypeFacade ejbFacade;

    List<PharmaceuticalItemType> selectedItems;

    private PharmaceuticalItemType current;

    private List<PharmaceuticalItemType> items = null;

    String selectText = "";

    List<PharmaceuticalItemType> pharmaceuticalItemTypeList = null;

    public void prepareAdd() {
        current = new PharmaceuticalItemType();
    }

    public void setSelectedItems(List<PharmaceuticalItemType> selectedItems) {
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

    public PharmaceuticalItemTypeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PharmaceuticalItemTypeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PharmaceuticalItemType getCurrent() {
        if (current == null) {
            current = new PharmaceuticalItemType();
        }
        return current;
    }

    public void setCurrent(PharmaceuticalItemType current) {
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

    private PharmaceuticalItemTypeFacade getFacade() {
        return ejbFacade;
    }

    public List<PharmaceuticalItemType> getItems() {
        if (items == null) {
            String j;
            j = (("select t " + " from PharmaceuticalItemType t ") + " where t.retired=false ") + " order by t.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public List<PharmaceuticalItemType> completeCategory(String qry) {
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        if (qry != null) {
            pharmaceuticalItemTypeList = getFacade().findByJpql("select c from PharmaceuticalItemType c where " + " c.retired=false and ((c.name) like :n) order by c.name", m, 20);
        }
        if (pharmaceuticalItemTypeList == null) {
            pharmaceuticalItemTypeList = new ArrayList<>();
        }
        return pharmaceuticalItemTypeList;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PharmaceuticalItemTypeControllerConverter {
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
