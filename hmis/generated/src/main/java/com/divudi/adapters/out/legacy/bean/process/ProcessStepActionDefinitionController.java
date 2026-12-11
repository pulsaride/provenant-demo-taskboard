package com.divudi.adapters.out.legacy.bean.process;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.process.ProcessDefinition;
import com.divudi.core.entity.process.ProcessStepActionDefinition;
import com.divudi.core.entity.process.ProcessStepDefinition;
import com.divudi.adapters.out.legacy.core.facade.ProcessStepActionDefinitionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ProcessStepActionDefinitionController implements Serializable {

    public ProcessStepActionDefinitionController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ProcessStepActionDefinitionFacade processStepActionDefinitionFacade;

    private ProcessStepActionDefinition current;

    private List<ProcessStepActionDefinition> items = null;

    private ProcessDefinition processDefinition;

    private ProcessStepDefinition processStepDefinition;

    private boolean editable;

    public ProcessStepActionDefinition getCurrent() {
        return current;
    }

    public void setCurrent(ProcessStepActionDefinition current) {
        this.current = current;
    }

    public List<ProcessStepActionDefinition> getItems() {
        if (items == null) {
            fillAllProcessStepActionDefinitions();
        }
        return items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public String navigateToManageProcessStepActionDefinitions() {
        fillAllProcessStepActionDefinitions();
        return "/process/admin/process_step_action_definitions?faces-redirect=true";
    }

    public List<ProcessStepActionDefinition> getItemsOfSelectedProcessStepDefinition(ProcessStepDefinition psd) {
        String jpql = (("SELECT p FROM ProcessStepActionDefinition p " + " WHERE p.retired = :ret ") + " and p.processStepDefinition=:psd ") + " ORDER BY p.name";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("psd", psd);
        current = null;
        return getProcessStepActionDefinitionFacade().findByJpql(jpql, params);
    }

    public void fillAllProcessStepActionDefinitions() {
        String jpql = "SELECT p FROM ProcessStepActionDefinition p WHERE p.retired = :ret ORDER BY p.name";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ret", false);
        items = processStepActionDefinitionFacade.findByJpql(jpql, params, TemporalType.TIME);
    }

    public String addNewProcessStepActionDefinition() {
        current = new ProcessStepActionDefinition();
        current.setProcessStepDefinition(processStepDefinition);
        current.setVersion("1.0");
        current.setSequenceOrder((double) (getItems().size() + 1));
        editable = true;
        return null;
    }

    public String editExistingProcessStepActionDefinition() {
        if (current == null) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_WARN, "No Action Selected", "Please select an action to edit."));
            return null;
        }
        this.editable = true;
        return null; // Stay on the same page
    }

    public String saveOrUpdateProcessStepActionDefinition() {
        try {
            if (current.getId() == null) {
                processStepActionDefinitionFacade.create(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Action Created", "Process step action has been successfully created."));
            } else {
                processStepActionDefinitionFacade.edit(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Action Updated", "Process step action has been successfully updated."));
            }
            items = null; // Invalidate list to trigger re-query
            editable = false;
        } catch (Exception e) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", "An error occurred while saving the process step action."));
        }
        return null; // Stay on the same page
    }

    public String deleteProcessStepActionDefinition() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return null;
        }

        try {
            current.setRetired(true);
            processStepActionDefinitionFacade.edit(current);
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Action Retired", "Process step action has been successfully retired."));
            items = null; // Invalidate list to trigger re-query
        } catch (Exception e) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", "An error occurred while retiring the process step action."));
        }

        return null; // Stay on the same page
    }

    public void reset() {
        current = null;
        items = null;
        editable = false;
    }

    public ProcessStepActionDefinitionFacade getProcessStepActionDefinitionFacade() {
        return processStepActionDefinitionFacade;
    }

    public ProcessDefinition getProcessDefinition() {
        return processDefinition;
    }

    public void setProcessDefinition(ProcessDefinition processDefinition) {
        this.processDefinition = processDefinition;
    }

    public ProcessStepDefinition getProcessStepDefinition() {
        return processStepDefinition;
    }

    public void setProcessStepDefinition(ProcessStepDefinition processStepDefinition) {
        this.processStepDefinition = processStepDefinition;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ProcessStepActionDefinitionControllerConverter {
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
