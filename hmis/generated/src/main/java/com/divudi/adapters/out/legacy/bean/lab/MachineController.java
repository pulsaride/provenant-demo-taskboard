package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.lab.Machine;
import com.divudi.adapters.out.legacy.core.facade.MachineFacade;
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
public class MachineController implements Serializable {

    public MachineController() {
    }

    @Autowired
    @Lazy
    MachineFacade ejbFacade;

    @Inject
    SessionController sessionController;

    Machine current;

    List<Machine> items;

    private Institution institution;

    private List<Machine> institutionMachines;

    public List<Machine> getItems() {
        if (items == null) {
            items = fillMachines();
        }
        return items;
    }

    public void prepareAdd() {
        current = new Machine();
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private void recreateModel() {
        items = null;
    }

    public Machine findMachine(Long id) {
        return ejbFacade.find(id);
    }

    public Machine findMachine(String strId) {
        if (strId == null) {
            return null;
        }
        Long id;
        try {
            id = Long.valueOf(strId);
        } catch (Exception e) {
            return null;
        }
        return ejbFacade.find(id);
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getEjbFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public Machine findAndCreateAnalyserByName(String qry) {
        Machine ma;
        String jpql;
        jpql = ((("select ma from " + " Machine ma ") + " where ma.retired=:ret ") + " and ma.name=:name ") + " order by ma.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        ma = ejbFacade.findFirstByJpql(jpql, m);
        if (ma == null) {
            ma = new Machine();
            ma.setName(qry);
            ma.setCreatedAt(new Date());
            ejbFacade.create(ma);
        }
        return ma;
    }

    public MachineFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(MachineFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Machine getCurrent() {
        if (current == null) {
            current = new Machine();
        }
        return current;
    }

    public Machine getAnyMachine() {
        return getItems().get(0);
    }

    public void setCurrent(Machine current) {
        this.current = current;
    }

    @Deprecated
    public List<Machine> getInstitutionMachines() {
        if (sessionController.getLoggedUser().getInstitution() != institution) {
            institutionMachines = null;
            institution = sessionController.getLoggedUser().getInstitution();
        }
        if (institutionMachines == null) {
            String j = "select m from Machine m where m.institution=:ins order by m.name";
            Map m = new HashMap();
            m.put("ins", institution);
            institutionMachines = getEjbFacade().findByJpql(j, m);
        }
        return institutionMachines;
    }

    public List<Machine> fillMachines() {
        String j = (("select m " + " from Machine m ") + " where m.retired=:ret ") + " order by m.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getEjbFacade().findByJpql(j, m);
    }

    public void setInstitutionMachines(List<Machine> institutionMachines) {
        this.institutionMachines = institutionMachines;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MachineControllerConverter {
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
