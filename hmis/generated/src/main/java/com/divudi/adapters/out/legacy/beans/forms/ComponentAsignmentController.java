package com.divudi.adapters.out.legacy.beans.forms;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.forms.ComponentAsignment;
import com.divudi.adapters.out.legacy.core.facade.forms.ComponentAssignmentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ComponentAsignmentController implements Serializable {

    public ComponentAsignmentController() {
    }

    @Autowired
    @Lazy
    ComponentAssignmentFacade componentAsignmentFacade;

    private ComponentAsignment current;

    public void saveCurrent() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to sava");
            return;
        }
        if (current.getId() == null) {
            componentAsignmentFacade.create(current);
        } else {
            componentAsignmentFacade.edit(current);
        }
        JsfUtil.addSuccessMessage("Saved");
    }

    public String navigateToAddNewForms() {
        current = new ComponentAsignment();
        return "/forms/add";
    }

    public String navigateToListAllForms() {
        return "/forms/add";
    }

    public ComponentAsignment getCurrent() {
        return current;
    }

    public void setCurrent(ComponentAsignment current) {
        this.current = current;
    }
}
