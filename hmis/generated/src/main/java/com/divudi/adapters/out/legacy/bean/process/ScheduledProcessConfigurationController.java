package com.divudi.adapters.out.legacy.bean.process;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.ScheduledProcessConfiguration;
import com.divudi.adapters.out.legacy.core.facade.ScheduledProcessConfigurationFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.ScheduledProcessService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ScheduledProcessConfigurationController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ScheduledProcessConfigurationFacade scheduledProcessConfigurationFacade;

    private final SessionController sessionController;

    @Autowired
    @Lazy
    private ScheduledProcessService scheduledProcessService;

    private List<ScheduledProcessConfiguration> items;

    private ScheduledProcessConfiguration current;

    private boolean editable;

    public ScheduledProcessConfigurationController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public String navigateToManageScheduledProcessConfigurations() {
        fillItems();
        return "/process/admin/scheduled_process_configurations?faces-redirect=true";
    }

    public void fillItems() {
        String jpql = "select c from ScheduledProcessConfiguration c where c.retired=false order by c.scheduledProcess";
        items = scheduledProcessConfigurationFacade.findByJpql(jpql, new HashMap<>(), TemporalType.TIMESTAMP);
    }

    public void prepareAdd() {
        current = new ScheduledProcessConfiguration();
        editable = true;
    }

    public void edit() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select one to edit");
            return;
        }
        editable = true;
    }

    public void cancel() {
        current = null;
        editable = false;
    }

    public void save() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (current.getId() == null) {
            current.setCreatedAt(new Date());
            current.setCreatedBy(sessionController.getLoggedUser());
            scheduledProcessConfigurationFacade.create(current);
            JsfUtil.addSuccessMessage("Saved");
        } else {
            scheduledProcessConfigurationFacade.edit(current);
            JsfUtil.addSuccessMessage("Updated");
        }
        fillItems();
        editable = false;
    }

    public void delete() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }
        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetiredBy(sessionController.getLoggedUser());
        scheduledProcessConfigurationFacade.edit(current);
        JsfUtil.addSuccessMessage("Deleted");
        fillItems();
        current = null;
        editable = false;
    }

    public void runLastScheduled() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        scheduledProcessService.executeScheduledProcessManual(current, false);
        JsfUtil.addSuccessMessage("Process executed for last schedule");
    }

    public void runNextScheduled() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        scheduledProcessService.executeScheduledProcessManual(current, true);
        JsfUtil.addSuccessMessage("Process executed for next schedule");
    }

    public List<ScheduledProcessConfiguration> getItems() {
        if (items == null) {
            fillItems();
        }
        return items;
    }

    public ScheduledProcessConfiguration getCurrent() {
        return current;
    }

    public void setCurrent(ScheduledProcessConfiguration current) {
        this.current = current;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public ScheduledProcessConfigurationFacade getScheduledProcessConfigurationFacade() {
        return scheduledProcessConfigurationFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ScheduledProcessConfigurationConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
