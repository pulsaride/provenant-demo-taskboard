package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.VmppDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.VmppFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StoreVmppController implements Serializable {

    public StoreVmppController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private VmppFacade ejbFacade;

    @Inject
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private Vmpp current;

    private List<Vmpp> items;

    private VmppDto selectedVmppDto;

    private List<VmppDto> vmppDtos;

    private List<VmppDto> storeVmppListDtos;

    private List<AuditEvent> vmppAuditEvents;

    private boolean editable;

    private Map<String, Object> beforeEditData;

    private String filterStatus = "active";

    public List<Vmpp> completeVmpp(String query) {
        if ((query == null) || query.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = (("SELECT c FROM Vmpp c WHERE c.retired = false " + "AND LOWER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("query", ("%" + query.trim().toLowerCase()) + "%");
        params.put("dep", DepartmentType.Store);
        return getFacade().findByJpqlWithoutCache(jpql, params);
    }

    public void prepareAdd() {
        current = new Vmpp();
        current.setDepartmentType(DepartmentType.Store);
        selectedVmppDto = null;
        vmppAuditEvents = null;
        beforeEditData = null;
        editable = true;
    }

    public void edit() {
        if ((current == null) || (current.getId() == null)) {
            JsfUtil.addErrorMessage("Please select a VMPP to edit");
            return;
        }
        if (current.isInactive()) {
            JsfUtil.addWarningMessage(("Editing inactive VMPP '" + current.getName()) + "'");
        }
        if (current.getId() != null) {
            selectedVmppDto = createVmppDto(current);
        }
        beforeEditData = createAuditMap(current);
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedVmppDto = null;
        vmppAuditEvents = null;
        beforeEditData = null;
        editable = false;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private VmppFacade getFacade() {
        return ejbFacade;
    }

    public VmppFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(VmppFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Vmpp getCurrent() {
        if (current == null) {
            current = new Vmpp();
            current.setDepartmentType(DepartmentType.Store);
        }
        return current;
    }

    public void setCurrent(Vmpp current) {
        this.current = current;
    }

    public List<Vmpp> getItems() {
        if (items == null) {
            String jpql = ("select v from Vmpp v " + "where v.departmentType=:dep ") + "and v.retired=:retired ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Store);
            params.put("retired", false);
            if ("active".equals(filterStatus)) {
                jpql += "and v.inactive=:inactive ";
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "and v.inactive=:inactive ";
                    params.put("inactive", true);
                }
            }
            jpql += "order by v.name";
            items = getFacade().findByJpql(jpql, params);
        }
        return items;
    }

    public void setItems(List<Vmpp> items) {
        this.items = items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<VmppDto> getVmppDtos() {
        if (vmppDtos == null) {
            String jpql = ("SELECT new com.divudi.core.data.dto.VmppDto(" + "v.id, v.name, v.code, v.retired, v.inactive) ") + "FROM Vmpp v WHERE v.departmentType=:dep AND v.retired=:retired ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Store);
            params.put("retired", false);
            if ("active".equals(filterStatus)) {
                jpql += "AND v.inactive=:inactive ";
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "AND v.inactive=:inactive ";
                    params.put("inactive", true);
                }
            }
            jpql += "ORDER BY v.name";
            vmppDtos = (List<VmppDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return vmppDtos;
    }

    public List<VmppDto> getStoreVmppListDtos() {
        if (storeVmppListDtos == null) {
            String jpql = (((("SELECT new com.divudi.core.data.dto.VmppDto(" + "a.id, a.name, a.code, ") + "a.retired, a.inactive, v.id, v.name) ") + "FROM Vmpp a ") + "LEFT JOIN a.vmp v ") + "WHERE a.retired=false AND a.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Store);
            if ("active".equals(filterStatus)) {
                jpql += "AND a.inactive=:inact ";
                params.put("inact", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "AND a.inactive=:inact ";
                    params.put("inact", true);
                }
            }
            jpql += "ORDER BY a.name";
            storeVmppListDtos = (List<VmppDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return storeVmppListDtos;
    }

    public String navigateToStoreVmppList() {
        storeVmppListDtos = null;
        getStoreVmppListDtos();
        return "/pharmacy/admin/store_vmpp_list?faces-redirect=true";
    }

    public List<VmppDto> completeVmppDto(String query) {
        if (query == null || query.trim().length() < 2) {
            return new ArrayList<>();
        }

        String jpql = "SELECT new com.divudi.core.data.dto.VmppDto("
                + "v.id, v.name, v.code, v.retired, v.inactive) "
                + "FROM Vmpp v WHERE LOWER(v.name) LIKE :query "
                + "AND v.departmentType=:dep AND v.retired=:retired ";

        Map<String, Object> params = new HashMap<>();
        params.put("query", "%" + query.toLowerCase() + "%");
        params.put("dep", DepartmentType.Store);
        params.put("retired", false);

        if ("active".equals(filterStatus)) {
            jpql += "AND v.inactive=:inactive ";
            params.put("inactive", false);
        } else if ("inactive".equals(filterStatus)) {
            jpql += "AND v.inactive=:inactive ";
            params.put("inactive", true);
        }

        jpql += "ORDER BY v.name";

        try {
            return (List<VmppDto>) getFacade().findLightsByJpql(jpql, params);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public VmppDto getSelectedVmppDto() {
        return selectedVmppDto;
    }

    public void setSelectedVmppDto(VmppDto selectedVmppDto) {
        this.selectedVmppDto = selectedVmppDto;
        if ((selectedVmppDto != null) && (selectedVmppDto.getId() != null)) {
            this.current = getFacade().find(selectedVmppDto.getId());
        } else {
            this.current = null;
        }
    }

    public VmppDto createVmppDto(Vmpp vmpp) {
        if (vmpp == null) {
            return null;
        }
        return new VmppDto(vmpp.getId(), vmpp.getName(), vmpp.getCode(), vmpp.isRetired(), vmpp.isInactive());
    }

    public String getFilterStatus() {
        return filterStatus;
    }

    public void setFilterStatus(String filterStatus) {
        this.filterStatus = filterStatus;
        vmppDtos = null;
    }

    public void setFilterToActive() {
        filterStatus = "active";
        refreshData();
    }

    public void setFilterToInactive() {
        filterStatus = "inactive";
        refreshData();
    }

    public void setFilterToAll() {
        filterStatus = "all";
        refreshData();
    }

    public void refreshData() {
        items = null;
        vmppDtos = null;
        storeVmppListDtos = null;

        if (current != null) {
            boolean shouldKeepSelection = false;
            switch (filterStatus) {
                case "active":
                    shouldKeepSelection = !current.isInactive();
                    break;
                case "inactive":
                    shouldKeepSelection = current.isInactive();
                    break;
                case "all":
                    shouldKeepSelection = true;
                    break;
            }

            if (!shouldKeepSelection) {
                current = null;
                selectedVmppDto = null;
                vmppAuditEvents = null;
            }
        }
    }

    public boolean isShowingActive() {
        return "active".equals(filterStatus);
    }

    public boolean isShowingInactive() {
        return "inactive".equals(filterStatus);
    }

    public boolean isShowingAll() {
        return "all".equals(filterStatus);
    }

    public String getFilterStatusDisplay() {
        switch (filterStatus) {
            case "active":
                return "Active Store VMPPs";
            case "inactive":
                return "Inactive Store VMPPs";
            case "all":
                return "All Store VMPPs";
            default:
                return "Active Store VMPPs";
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleVmppStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleVmppStatus — see lower::lir's module docs");
    }

    public String getToggleStatusButtonText() {
        if (current == null || current.getId() == null) {
            return "Toggle Status";
        }
        return current.isInactive() ? "Activate" : "Deactivate";
    }

    public String getToggleStatusButtonIcon() {
        if (current == null || current.getId() == null) {
            return "fas fa-toggle-off";
        }
        return current.isInactive() ? "fas fa-check-circle" : "fas fa-times-circle";
    }

    public String getToggleStatusButtonClass() {
        if (current == null || current.getId() == null) {
            return "ui-button-secondary";
        }
        return current.isInactive() ? "ui-button-success" : "ui-button-warning";
    }

    private Map<String, Object> createAuditMap(Vmpp vmpp) {
        Map<String, Object> auditData = new HashMap<>();
        if (vmpp != null) {
            auditData.put("id", vmpp.getId());
            auditData.put("name", vmpp.getName());
            auditData.put("code", vmpp.getCode());
            auditData.put("retired", vmpp.isRetired());
            auditData.put("inactive", vmpp.isInactive());
            auditData.put("departmentType", vmpp.getDepartmentType() != null
                    ? vmpp.getDepartmentType().toString() : null);
            auditData.put("descreption", vmpp.getDescreption());
            auditData.put("vmpId", vmpp.getVmp() != null ? vmpp.getVmp().getId() : null);
            auditData.put("vmpName", vmpp.getVmp() != null ? vmpp.getVmp().getName() : null);
        }
        return auditData;
    }

    public void fillVmppAuditEvents() {
        vmppAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "StoreVmpp");

                vmppAuditEvents = auditEventFacade.findByJpql(jpql, params);
            } catch (Exception e) {
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        }
    }

    public String navigateToVmppAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select a VMPP first");
            return null;
        }
        fillVmppAuditEvents();
        return "/pharmacy/admin/store_vmpp_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getVmppAuditEvents() {
        return vmppAuditEvents;
    }

    public void setVmppAuditEvents(List<AuditEvent> vmppAuditEvents) {
        this.vmppAuditEvents = vmppAuditEvents;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreVmppDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VmppControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
