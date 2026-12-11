package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.AtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Atm;
import com.divudi.adapters.out.legacy.core.facade.AtmFacade;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class StoreAtmController implements Serializable {

    public StoreAtmController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private AtmFacade ejbFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private Atm current;

    private List<Atm> items;

    private List<AtmDto> atmDtoList;

    private AtmDto selectedAtmDto;

    private List<AtmDto> storeAtmListDtos;

    private List<AuditEvent> atmAuditEvents;

    private boolean editable;

    private String filterStatus = "active";

    public List<Atm> completeAtm(String query) {
        if (query == null) {
            return new ArrayList<>();
        }
        String sql = (("SELECT c FROM Atm c WHERE c.retired=:retired " + "AND UPPER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("query", ("%" + query.toUpperCase()) + "%");
        params.put("dep", DepartmentType.Store);
        return getFacade().findByJpql(sql, params);
    }

    public void prepareAdd() {
        current = new Atm();
        current.setDepartmentType(DepartmentType.Store);
        selectedAtmDto = null;
        editable = true;
    }

    public void edit() {
        if ((current == null) || (current.getId() == null)) {
            JsfUtil.addErrorMessage("Please select an ATM to edit");
            return;
        }
        if (current.isInactive()) {
            JsfUtil.addWarningMessage(("Editing inactive ATM '" + current.getName()) + "'");
        }
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedAtmDto = null;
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

    private AtmFacade getFacade() {
        return ejbFacade;
    }

    public AtmFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(AtmFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Atm getCurrent() {
        if (current == null) {
            current = new Atm();
            current.setDepartmentType(DepartmentType.Store);
        }
        return current;
    }

    public void setCurrent(Atm current) {
        this.current = current;
    }

    public List<Atm> getItems() {
        if (items == null) {
            String sql = "SELECT c FROM Atm c WHERE c.retired=:retired " + "AND c.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("dep", DepartmentType.Store);
            if ("active".equals(filterStatus)) {
                sql += "AND c.inactive=:inactive ";
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    sql += "AND c.inactive=:inactive ";
                    params.put("inactive", true);
                }
            }
            sql += "ORDER BY c.name";
            items = getFacade().findByJpql(sql, params);
        }
        return items;
    }

    public void setItems(List<Atm> items) {
        this.items = items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<AtmDto> getAtmDtos() {
        if (atmDtoList == null) {
            String jpql = ((((((("SELECT new com.divudi.core.data.dto.AtmDto(" + "a.id, ") + "a.name, ") + "a.code, ") + "a.descreption, ") + "a.retired, ") + "a.inactive) ") + "FROM Atm a WHERE a.retired=:retired ") + "AND a.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("dep", DepartmentType.Store);
            if ("active".equals(filterStatus)) {
                jpql += "AND a.inactive=:inactive ";
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "AND a.inactive=:inactive ";
                    params.put("inactive", true);
                }
            }
            jpql += "ORDER BY a.name";
            atmDtoList = (List<AtmDto>) (getFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        }
        return atmDtoList;
    }

    public List<AtmDto> completeAtmDto(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String jpql = "SELECT new com.divudi.core.data.dto.AtmDto("
                + "a.id, "
                + "a.name, "
                + "a.code, "
                + "a.descreption, "
                + "a.retired, "
                + "a.inactive) "
                + "FROM Atm a WHERE a.retired=:retired "
                + "AND a.name LIKE :query "
                + "AND a.departmentType=:dep ";

        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("query", "%" + query + "%");
        params.put("dep", DepartmentType.Store);

        if ("active".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", false);
        } else if ("inactive".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", true);
        }

        jpql += "ORDER BY a.name";

        try {
            return (List<AtmDto>) getFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public void clearDtoCache() {
        atmDtoList = null;
    }

    public AtmDto createAtmDto(Atm atm) {
        if (atm == null) {
            return null;
        }
        AtmDto dto = new AtmDto(atm.getId(), atm.getName(), atm.getCode(), atm.getDescreption(), atm.isRetired(), atm.isInactive());
        return dto;
    }

    public List<AtmDto> getAtmDtoList() {
        return getAtmDtos();
    }

    public void setAtmDtoList(List<AtmDto> atmDtoList) {
        this.atmDtoList = atmDtoList;
    }

    public AtmDto getSelectedAtmDto() {
        return selectedAtmDto;
    }

    public void setSelectedAtmDto(AtmDto selectedAtmDto) {
        this.selectedAtmDto = selectedAtmDto;
        if ((selectedAtmDto != null) && (selectedAtmDto.getId() != null)) {
            this.current = getFacade().find(selectedAtmDto.getId());
        } else {
            this.current = null;
        }
    }

    public List<AtmDto> getStoreAtmListDtos() {
        if (storeAtmListDtos == null) {
            String jpql = (((("SELECT new com.divudi.core.data.dto.AtmDto(" + "a.id, a.name, a.code, a.descreption, ") + "a.retired, a.inactive, v.id, v.name) ") + "FROM Atm a ") + "LEFT JOIN a.vtm v ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            storeAtmListDtos = (List<AtmDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return storeAtmListDtos;
    }

    public String navigateToStoreAtmList() {
        storeAtmListDtos = null;
        getStoreAtmListDtos();
        return "/pharmacy/admin/store_atm_list?faces-redirect=true";
    }

    public String getFilterStatus() {
        return filterStatus;
    }

    public void setFilterStatus(String filterStatus) {
        this.filterStatus = filterStatus;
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
        clearDtoCache();
        storeAtmListDtos = null;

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
                selectedAtmDto = null;
                atmAuditEvents = null;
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
                return "Active Store ATMs";
            case "inactive":
                return "Inactive Store ATMs";
            case "all":
                return "All Store ATMs";
            default:
                return "Active Store ATMs";
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleAtmStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleAtmStatus — see lower::lir's module docs");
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

    private Map<String, Object> createAuditMap(Atm atm) {
        Map<String, Object> auditData = new HashMap<>();
        if (atm != null) {
            auditData.put("id", atm.getId());
            auditData.put("name", atm.getName());
            auditData.put("code", atm.getCode());
            auditData.put("retired", atm.isRetired());
            auditData.put("inactive", atm.isInactive());
            auditData.put("departmentType", atm.getDepartmentType() != null ? atm.getDepartmentType().toString() : null);
            auditData.put("descreption", atm.getDescreption());
            auditData.put("vtmId", atm.getVtm() != null ? atm.getVtm().getId() : null);
            auditData.put("vtmName", atm.getVtm() != null ? atm.getVtm().getName() : null);
        }
        return auditData;
    }

    public void fillAtmAuditEvents() {
        atmAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "StoreAtm");

                atmAuditEvents = auditEventFacade.findByJpql(jpql, params);
            } catch (Exception e) {
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        }
    }

    public String navigateToAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select an ATM first");
            return null;
        }
        fillAtmAuditEvents();
        return "/pharmacy/admin/store_atm_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getAtmAuditEvents() {
        return atmAuditEvents;
    }

    public void setAtmAuditEvents(List<AuditEvent> atmAuditEvents) {
        this.atmAuditEvents = atmAuditEvents;
    }

    private boolean validateAtm() {
        if (current == null) {
            JsfUtil.addErrorMessage("No ATM selected for validation");
            return false;
        }

        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("ATM name is required");
            return false;
        }

        if (checkAtmName(current.getName(), current)) {
            JsfUtil.addErrorMessage("An ATM with this name already exists");
            return false;
        }

        if (current.getCode() != null && !current.getCode().trim().isEmpty()) {
            if (checkAtmCode(current.getCode(), current)) {
                JsfUtil.addErrorMessage("An ATM with this code already exists");
                return false;
            }
        }

        return true;
    }

    public boolean checkAtmName(String name, Atm savingAtm) {
        if (((savingAtm == null) || (name == null)) || name.trim().isEmpty()) {
            return false;
        }
        Map<String, Object> params = new HashMap<>();
        String jpql = "SELECT c FROM Atm c WHERE c.retired=:retired AND UPPER(c.name)=:name";
        if (savingAtm.getId() != null) {
            jpql += " AND c.id <> :id";
            params.put("id", savingAtm.getId());
        }
        params.put("retired", false);
        params.put("name", name.toUpperCase().trim());
        Atm atm = getFacade().findFirstByJpql(jpql, params);
        return atm != null;
    }

    public boolean checkAtmCode(String code, Atm savingAtm) {
        if (((savingAtm == null) || (code == null)) || code.trim().isEmpty()) {
            return false;
        }
        Map<String, Object> params = new HashMap<>();
        String jpql = "SELECT c FROM Atm c WHERE c.retired=:retired AND UPPER(c.code)=:code";
        if (savingAtm.getId() != null) {
            jpql += " AND c.id <> :id";
            params.put("id", savingAtm.getId());
        }
        params.put("retired", false);
        params.put("code", code.toUpperCase().trim());
        Atm atm = getFacade().findFirstByJpql(jpql, params);
        return atm != null;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreAtmDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AtmControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
