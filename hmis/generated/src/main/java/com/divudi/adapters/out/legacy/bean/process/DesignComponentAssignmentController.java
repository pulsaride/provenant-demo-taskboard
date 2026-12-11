package com.divudi.adapters.out.legacy.bean.process;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.web.DesignComponentAssignment;
import com.divudi.adapters.out.legacy.core.facade.web.DesignComponentAssignmentFacade;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class DesignComponentAssignmentController implements Serializable {

    public DesignComponentAssignmentController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private DesignComponentAssignmentFacade designComponentAssignmentFacade;

    private DesignComponentAssignment current;

    private List<DesignComponentAssignment> items;

    public DesignComponentAssignment getCurrent() {
        return current;
    }

    public void setCurrent(DesignComponentAssignment current) {
        this.current = current;
    }

    public List<DesignComponentAssignment> getItems() {
        if (items == null) {
            items = designComponentAssignmentFacade.findAll();
        }
        return items;
    }

    public String prepareCreate() {
        current = new DesignComponentAssignment();
        return "/forms/design_component_assignment_create?faces-redirect=true";
    }

    public String navigateToList() {
        return "/forms/design_component_assignment_list?faces-redirect=true";
    }

    public String prepareEdit(DesignComponentAssignment assignment) {
        current = assignment;
        return "/forms/design_component_assignment_edit?faces-redirect=true";
    }

    public String saveOrUpdate() {
        try {
            if (current.getDesignComponent() == null) {
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_ERROR, "Validation Error", "A Design Component must be selected."));
                return null;
            }

            if (current.getProcessDefinition() == null
                    && current.getProcessStepDefinition() == null
                    && current.getProcessStepActionDefinition() == null) {
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_ERROR, "Validation Error", "At least one entity (Process Definition, Process Step Definition, or Process Step Action Definition) must be assigned."));
                return null;
            }

            if (current.getId() == null) {
                designComponentAssignmentFacade.create(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Created", "Assignment successfully created."));
            } else {
                designComponentAssignmentFacade.edit(current);
                UiEffects.current().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Updated", "Assignment successfully updated."));
            }
            items = null; // Refresh list
        } catch (Exception e) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", "An error occurred while saving the assignment."));
        }
        return null; // Stay on the same page
    }

    public String delete(DesignComponentAssignment assignment) {
        try {
            designComponentAssignmentFacade.remove(assignment);
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Deleted", "Assignment successfully deleted."));
            items = null; // Refresh list
        } catch (Exception e) {
            UiEffects.current().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", "An error occurred while deleting the assignment."));
        }
        return null; // Stay on the same page
    }

    public DesignComponentAssignment find(Long id) {
        return designComponentAssignmentFacade.find(id);
    }

    public List<DesignComponentAssignment> fetchAssignments(Date fromDate, Date toDate, String assignedEntityType) {
        String jpql = "SELECT dca FROM DesignComponentAssignment dca WHERE dca.retired = :ret";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);

        if (fromDate != null) {
            jpql += " AND dca.createdAt >= :fromDate";
            params.put("fromDate", fromDate);
        }
        if (toDate != null) {
            jpql += " AND dca.createdAt <= :toDate";
            params.put("toDate", toDate);
        }
        if (assignedEntityType != null && !assignedEntityType.isEmpty()) {
            jpql += " AND dca.assignedEntityType = :assignedEntityType";
            params.put("assignedEntityType", assignedEntityType);
        }

        jpql += " ORDER BY dca.createdAt DESC";

        return designComponentAssignmentFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DesignComponentAssignmentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(Long value) {
            return value != null ? value.toString() : "";
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
