package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.lab.InvestigationTube;
import com.divudi.adapters.out.legacy.core.facade.InvestigationTubeFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InvestigationTubeController implements Serializable {

    public InvestigationTubeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private InvestigationTubeFacade ejbFacade;

    private InvestigationTube current;

    private List<InvestigationTube> items = null;

    public String navigateToManageContainers() {
        prepareAdd();
        return "/admin/lims/manage_containers?faces-redirect=true";
    }

    public String navigateToAddTube() {
        current = new InvestigationTube();
        return "/admin/lims/tube?faces-redirect=true";
    }

    public InvestigationTube getAnyTube() {
        return getItems().get(0);
    }

    public String navigateToEditTube() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return "";
        }
        return "/admin/lims/tube?faces-redirect=true";
    }

    public String navigateToListTubes() {
        getItems();
        return "/admin/lims/tube_list?faces-redirect=true";
    }

    public void prepareAdd() {
        current = new InvestigationTube();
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
            current.setCreater(sessionController.getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public InvestigationTube getTube(String name) {
        for (InvestigationTube tube : getItems()) {
            if (tube.getName().equalsIgnoreCase(name)) {
                return tube;
            }
        }
        return null; // or throw an exception if an unknown name is not acceptable
    }

    public InvestigationTube findAndCreateInvestigationTubeByName(String qry) {
        InvestigationTube i;
        String jpql;
        jpql = "select i from "
                + " InvestigationTube i "
                + " where i.retired=:ret "
                + " and i.name=:name "
                + " order by i.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        i = getFacade().findFirstByJpql(jpql, m);
        if(i==null){
            i = new InvestigationTube();
            i.setName(qry);
            i.setCreatedAt(new Date());
            i.setCreater(sessionController.getLoggedUser());
            getFacade().create(i);
        }
        return i;
    }

    public InvestigationTubeFacade getEjbFacade() {
        return ejbFacade;
    }

    public InvestigationTube getCurrent() {
        if (current == null) {
            current = new InvestigationTube();
        }
        return current;
    }

    public void setCurrent(InvestigationTube current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(sessionController.getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
    }

    private InvestigationTubeFacade getFacade() {
        return ejbFacade;
    }

    public List<InvestigationTube> getItems() {
        if (items == null) {
            items = fillItems();
        }
        return items;
    }

    private List<InvestigationTube> fillItems() {
        String jpql = (("select c " + " from InvestigationTube c ") + " where c.retired=:ret ") + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(jpql, m);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class InvestigationTubeControllerConverter {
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
