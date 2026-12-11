package com.divudi.adapters.out.legacy.bean.process;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.process.ProcessDefinition;
import com.divudi.core.entity.process.ProcessStepDefinition;
import com.divudi.adapters.out.legacy.core.facade.ProcessStepDefinitionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class ProcessStepDefinitionController implements Serializable {

    public ProcessStepDefinitionController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ProcessStepDefinitionFacade processStepDefinitionFacade;

    @Inject
    ProcessDefinitionController processDefinitionController;

    private ProcessStepDefinition current;

    private List<ProcessStepDefinition> items = null;

    private boolean editable;

    public ProcessStepDefinition getCurrent() {
        System.out.println("getCurrent");
        return current;
    }

    public void setCurrent(ProcessStepDefinition current) {
        System.out.println("setCurrent");
        this.current = current;
    }

    public List<ProcessStepDefinition> getItems() {
        if (items == null) {
            fillAllProcessStepDefinitions();
        }
        return items;
    }

    public List<ProcessStepDefinition> getItemsOfSelectedProcessDefinition(ProcessDefinition pd) {
        String jpql = (("SELECT p FROM ProcessStepDefinition p " + " WHERE p.retired = :ret ") + " and p.processDefinition=:pd ") + " ORDER BY p.sequenceOrder";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("pd", pd);
        current = null;
        return getProcessStepDefinitionFacade().findByJpql(jpql, params);
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public String navigateToManageProcessStepDefinitions() {
        fillAllProcessStepDefinitions();
        return "/process/admin/process_step_definitions?faces-redirect=true";
    }

    public void fillAllProcessStepDefinitions() {
        String jpql = "SELECT p FROM ProcessStepDefinition p WHERE p.retired = :ret ORDER BY p.sequenceOrder";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ret", false);
        items = processStepDefinitionFacade.findByJpql(jpql, params, TemporalType.TIME);
    }

    public String addNewProcessStepDefinition() {
        System.out.println("addNewProcessStepDefinition");
        current = new ProcessStepDefinition();
        current.setVersion("1.0");
        current.setSequenceOrder((double) (getItems().size() + 1));
        System.out.println("current = " + current);
        current.setProcessDefinition(processDefinitionController.getCurrent());
        editable = true;
        return null;
    }

    public String editExistingProcessStepDefinition() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select one to Edit");
            return null;
        }
        editable = true;
        return null;
    }

    public String saveOrUpdateProcessStepDefinition() {
        if(current==null){
            JsfUtil.addErrorMessage("Nothing to save");
            return null;
        }
        if(current.getVersion()==null){
            current.setVersion("1.0");
        }
        if(current.getSequenceOrder()==null){
            Double sn = (double) getItems().size() + 1;
            current.setSequenceOrder(sn);
        }
        try {
            if (current.getId() == null) {
                processStepDefinitionFacade.create(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Step Created", "Process step has been successfully created."));
            } else {
                processStepDefinitionFacade.edit(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Step Updated", "Process step has been successfully updated."));
            }
            items = null; // Invalidate list to trigger re-query
            editable = false;
        } catch (Exception e) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", "An error occurred while saving the process step."));
        }
        return null; // Stay on the same page
    }

    public String deleteProcessStepDefinition() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return null;
        }
        current.setRetired(true);
        processStepDefinitionFacade.edit(current);
        JsfUtil.addSuccessMessage("Deleted");
        items = null;
        return null;
    }

    public void reset() {
        current = null;
        items = null;
        editable = false;
    }

    public ProcessStepDefinitionFacade getProcessStepDefinitionFacade() {
        return processStepDefinitionFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ProcessStepDefinitionControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(java.lang.Long value) {
            return value != null ? value.toString() : "";
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
