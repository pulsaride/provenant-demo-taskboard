package com.divudi.adapters.out.legacy.bean.process;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.process.ProcessDefinition;
import com.divudi.adapters.out.legacy.core.facade.ProcessDefinitionFacade;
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
public class ProcessDefinitionController implements Serializable {

    public ProcessDefinitionController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ProcessDefinitionFacade processDefinitionFacade;

    private int index = 0;

    private ProcessDefinition current;

    private List<ProcessDefinition> items = null;

    private boolean editable;

    public ProcessDefinition getCurrent() {
        return current;
    }

    public void setCurrent(ProcessDefinition current) {
        this.current = current;
    }

    public List<ProcessDefinition> getItems() {
        if (items == null) {
            fillAllProcesses();
        }
        return items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public String navigateToManageProcessDefinitions() {
        fillAllProcesses();
        return "/process/admin/process_definitions?faces-redirect=true";
    }

    @Deprecated
    public String navigateToManageProcessIndex() {
        fillAllProcesses();
        return "/process/admin/index?faces-redirect=true";
    }

    public void fillAllProcesses() {
        String jpql = "SELECT p FROM ProcessDefinition p WHERE p.retired = :ret ORDER BY p.name";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ret", false);
        items = processDefinitionFacade.findByJpql(jpql, params, TemporalType.TIME);
    }

    public String addNewProcess() {
        current = new ProcessDefinition();
        editable = true;
        return null;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String editExistingProcess(ProcessDefinition processDefinition) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editExistingProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String saveOrUpdateProcess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveOrUpdateProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String deleteProcess(ProcessDefinition processDefinition) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void reset() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reset — see lower::lir's module docs");
    }

    public ProcessDefinitionFacade getProcessDefinitionFacade() {
        return processDefinitionFacade;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ProcessDefinitionControllerConverter {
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
