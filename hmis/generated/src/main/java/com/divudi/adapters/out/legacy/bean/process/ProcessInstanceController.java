package com.divudi.adapters.out.legacy.bean.process;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.process.ProcessInstance;
import com.divudi.adapters.out.legacy.core.facade.ProcessInstanceFacade;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ProcessInstanceController implements Serializable {

    public ProcessInstanceController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ProcessInstanceFacade processInstanceFacade;

    private ProcessInstance current;

    private List<ProcessInstance> items = null;

    private boolean editable;

    private int index;

    public ProcessInstance getCurrent() {
        return current;
    }

    public void setCurrent(ProcessInstance current) {
        this.current = current;
    }

    public List<ProcessInstance> getItems() {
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

    public void fillAllProcesses() {
        items = processInstanceFacade.findAll();
    }

    public String addNewProcess() {
        current = new ProcessInstance();
        editable = true;
        return null;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String editExistingProcess(ProcessInstance processInstance) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editExistingProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String saveOrUpdateProcess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveOrUpdateProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public String deleteProcess(ProcessInstance processInstance) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteProcess — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void reset() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reset — see lower::lir's module docs");
    }

    public ProcessInstanceFacade getProcessInstanceFacade() {
        return processInstanceFacade;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ProcessInstanceConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
