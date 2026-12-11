package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.AmppDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.adapters.out.legacy.core.facade.AmppFacade;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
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
public class StoreAmppController implements Serializable {

    public StoreAmppController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private AmppFacade ejbFacade;

    @Inject
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    private Ampp current;

    private List<Ampp> items;

    MeasurementUnit packUnit;

    private AmppDto selectedAmppDto;

    private List<AmppDto> amppDtos;

    private List<AmppDto> storeAmppListDtos;

    private List<AuditEvent> amppAuditEvents;

    private boolean editable;

    private Map<String, Object> beforeEditData;

    private String filterStatus = "active";

    public List<Ampp> completeAmpp(String query) {
        if ((query == null) || query.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = (("SELECT c FROM Ampp c WHERE c.retired = false " + "AND LOWER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("query", ("%" + query.trim().toLowerCase()) + "%");
        params.put("dep", DepartmentType.Store);
        return getFacade().findByJpqlWithoutCache(jpql, params);
    }

    public void prepareAdd() {
        current = new Ampp();
        current.setVmpp(new Vmpp());
        current.setDepartmentType(DepartmentType.Store);
        selectedAmppDto = null;
        amppAuditEvents = null;
        beforeEditData = null;
        editable = true;
    }

    public void edit() {
        if ((current == null) || (current.getId() == null)) {
            JsfUtil.addErrorMessage("Please select an AMPP to edit");
            return;
        }
        if (current.isInactive()) {
            JsfUtil.addWarningMessage(("Editing inactive AMPP '" + current.getName()) + "'");
        }
        if (current.getId() != null) {
            selectedAmppDto = createAmppDto(current);
        }
        beforeEditData = createAuditMap(current);
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedAmppDto = null;
        amppAuditEvents = null;
        beforeEditData = null;
        editable = false;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private AmppFacade getFacade() {
        return ejbFacade;
    }

    public AmppFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(AmppFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Ampp getCurrent() {
        if (current == null) {
            current = new Ampp();
            current.setDepartmentType(DepartmentType.Store);
            current.setDblValue(1.0f);
        }
        return current;
    }

    public void setCurrent(Ampp current) {
        this.current = current;
    }

    public MeasurementUnit getPackUnit() {
        return packUnit;
    }

    public void setPackUnit(MeasurementUnit packUnit) {
        this.packUnit = packUnit;
    }

    public List<Ampp> getItems() {
        if (items == null) {
            String jpql = ("select a from Ampp a " + "where a.departmentType=:dep ") + "and a.retired=:retired ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Store);
            params.put("retired", false);
            if ("active".equals(filterStatus)) {
                jpql += "and a.inactive=:inactive ";
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "and a.inactive=:inactive ";
                    params.put("inactive", true);
                }
            }
            jpql += "order by a.name";
            items = getFacade().findByJpql(jpql, params);
        }
        return items;
    }

    public void setItems(List<Ampp> items) {
        this.items = items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<AmppDto> getAmppDtos() {
        if (amppDtos == null) {
            String jpql = ("SELECT new com.divudi.core.data.dto.AmppDto(" + "a.id, a.name, a.code, a.retired, a.inactive) ") + "FROM Ampp a WHERE a.departmentType=:dep AND a.retired=:retired ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Store);
            params.put("retired", false);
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
            amppDtos = (List<AmppDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return amppDtos;
    }

    public List<AmppDto> completeAmppDto(String query) {
        if (query == null || query.trim().length() < 2) {
            return new ArrayList<>();
        }

        String jpql = "SELECT new com.divudi.core.data.dto.AmppDto("
                + "a.id, a.name, a.code, a.retired, a.inactive, "
                + "a.dblValue, a.amp.id, a.amp.name) "
                + "FROM Ampp a "
                + "WHERE (LOWER(a.name) LIKE :query "
                + "OR LOWER(a.amp.name) LIKE :query) "
                + "AND a.departmentType=:dep AND a.retired=:retired ";

        Map<String, Object> params = new HashMap<>();
        params.put("query", "%" + query.toLowerCase() + "%");
        params.put("dep", DepartmentType.Store);
        params.put("retired", false);

        if ("active".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", false);
        } else if ("inactive".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", true);
        }

        jpql += "ORDER BY a.name";

        try {
            return (List<AmppDto>) getFacade().findLightsByJpql(jpql, params);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public AmppDto getSelectedAmppDto() {
        return selectedAmppDto;
    }

    public void setSelectedAmppDto(AmppDto selectedAmppDto) {
        this.selectedAmppDto = selectedAmppDto;
        if ((selectedAmppDto != null) && (selectedAmppDto.getId() != null)) {
            this.current = getFacade().find(selectedAmppDto.getId());
        } else {
            this.current = null;
        }
    }

    public AmppDto createAmppDto(Ampp ampp) {
        if (ampp == null) {
            return null;
        }
        return new AmppDto(ampp.getId(), ampp.getName(), ampp.getCode(), ampp.isRetired(), ampp.isInactive());
    }

    public String getFilterStatus() {
        return filterStatus;
    }

    public void setFilterStatus(String filterStatus) {
        this.filterStatus = filterStatus;
        amppDtos = null;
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
        amppDtos = null;
        storeAmppListDtos = null;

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
                selectedAmppDto = null;
                amppAuditEvents = null;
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
                return "Active Store AMPPs";
            case "inactive":
                return "Inactive Store AMPPs";
            case "all":
                return "All Store AMPPs";
            default:
                return "Active Store AMPPs";
        }
    }

    public List<AmppDto> getStoreAmppListDtos() {
        if (storeAmppListDtos == null) {
            String jpql = (((((("SELECT new com.divudi.core.data.dto.AmppDto(" + "a.id, a.name, a.code, ") + "a.retired, a.inactive, a.dblValue, ") + "pu.name, amp.id, amp.name) ") + "FROM Ampp a ") + "LEFT JOIN a.amp amp ") + "LEFT JOIN a.packUnit pu ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            storeAmppListDtos = (List<AmppDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return storeAmppListDtos;
    }

    public String navigateToStoreAmppList() {
        setFilterToAll();
        getStoreAmppListDtos();
        return "/pharmacy/admin/store_ampp_list?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleAmppStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleAmppStatus — see lower::lir's module docs");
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

    private Map<String, Object> createAuditMap(Ampp ampp) {
        Map<String, Object> auditData = new HashMap<>();
        if (ampp != null) {
            auditData.put("id", ampp.getId());
            auditData.put("name", ampp.getName());
            auditData.put("code", ampp.getCode());
            auditData.put("retired", ampp.isRetired());
            auditData.put("inactive", ampp.isInactive());
            auditData.put("departmentType", ampp.getDepartmentType() != null
                    ? ampp.getDepartmentType().toString() : null);
            auditData.put("dblValue", ampp.getDblValue());
            auditData.put("ampId", ampp.getAmp() != null ? ampp.getAmp().getId() : null);
            auditData.put("ampName", ampp.getAmp() != null ? ampp.getAmp().getName() : null);
            auditData.put("vmppId", ampp.getVmpp() != null ? ampp.getVmpp().getId() : null);
        }
        return auditData;
    }

    public void fillAmppAuditEvents() {
        amppAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "StoreAmpp");

                amppAuditEvents = auditEventFacade.findByJpql(jpql, params);
            } catch (Exception e) {
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        }
    }

    public String navigateToAmppAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select an AMPP first");
            return null;
        }
        fillAmppAuditEvents();
        return "/pharmacy/admin/store_ampp_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getAmppAuditEvents() {
        return amppAuditEvents;
    }

    public void setAmppAuditEvents(List<AuditEvent> amppAuditEvents) {
        this.amppAuditEvents = amppAuditEvents;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreAmppDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AmppControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
