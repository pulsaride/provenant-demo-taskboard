package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.lab.Sample;
import com.divudi.adapters.out.legacy.core.facade.SampleFacade;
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
public class SampleController implements Serializable {

    public SampleController() {
    }

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private SampleFacade ejbFacade;

    private Sample current;

    private List<Sample> items = null;

    public List<Sample> fillAllItems() {
        String j = (("select s " + " from Sample s ") + " where s.retired=:ret ") + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public void prepareAdd() {
        current = new Sample();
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

    public Sample findAndCreateSampleByName(String qry) {
        Sample s;
        String jpql;
        jpql = "select s from "
                + " Sample s "
                + " where s.retired=:ret "
                + " and s.name=:name "
                + " order by s.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        s = getFacade().findFirstByJpql(jpql, m);
        if(s==null){
            s = new Sample();
            s.setName(qry);
            s.setCreatedAt(new Date());
            getFacade().create(s);
        }
        return s;
    }

    private SampleFacade getEjbFacade() {
        return ejbFacade;
    }

    private SessionController getSessionController() {
        return sessionController;
    }

    public Sample getCurrent() {
        if (current == null) {
            current = new Sample();
        }
        return current;
    }

    public Sample getAnySample() {
        return getItems().get(0);
    }

    public void setCurrent(Sample current) {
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
    }

    public String navigateToManageSpecimens() {
        prepareAdd();
        return "/admin/lims/manage_specimens?faces-redirect=true";
    }

    public String navigateToListItems() {
        return "/admin/lims/speciman_list?faces-redirect=true";
    }

    public String navigateToAddItem() {
        prepareAdd();
        return "/admin/lims/speciman?faces-redirect=true";
    }

    public String navigateToEditItem() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return null;
        }
        return "/admin/lims/speciman?faces-redirect=true";
    }

    private SampleFacade getFacade() {
        return ejbFacade;
    }

    public List<Sample> getItems() {
        if (items == null) {
            items = fillAllItems();
        }
        return items;
    }

    public Sample getSpecimen(String name) {
        for (Sample specimen : getItems()) {
            if (specimen.getName().equalsIgnoreCase(name)) {
                return specimen;
            }
        }
        return null; // or throw an exception if an unknown name is not acceptable
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SampleControllerConverter {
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
