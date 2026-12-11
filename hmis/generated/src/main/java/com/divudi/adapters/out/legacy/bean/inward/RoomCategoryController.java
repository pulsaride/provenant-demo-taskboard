package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.adapters.out.legacy.core.facade.RoomCategoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class RoomCategoryController implements Serializable {

    public RoomCategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private RoomCategoryFacade ejbFacade;

    List<RoomCategory> selectedItems;

    private RoomCategory current;

    private List<RoomCategory> items = null;

    String selectText = "";

    public List<RoomCategory> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from RoomCategory c where c.retired=false  and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new RoomCategory();
    }

    public void setSelectedItems(List<RoomCategory> selectedItems) {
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

    public RoomCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(RoomCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public RoomCategory getCurrent() {
        if (current == null) {
            current = new RoomCategory();
        }
        return current;
    }

    public void setCurrent(RoomCategory current) {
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

    private RoomCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<RoomCategory> getItems() {
        if (items == null) {
            String sql = "SELECT i FROM RoomCategory i where i.retired=false  order by i.name";
            items = getEjbFacade().findByJpql(sql);
        }
        return items;
    }

    public List<RoomCategory> completeRoomCategory(String qry) {
        String sql;
        sql = ("select c from RoomCategory c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name";
        return getFacade().findByJpql(sql);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class RoomCategoryControllerConverter {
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
