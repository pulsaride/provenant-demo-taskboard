package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.VtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.VtmFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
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
public class StoreVtmController implements Serializable {

    public StoreVtmController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private VtmFacade ejbFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private Vtm current;

    private List<Vtm> items;

    private List<VtmDto> vtmDtoList;

    private List<VtmDto> storeVtmListDtos;

    private VtmDto selectedVtmDto;

    private List<AuditEvent> vtmAuditEvents;

    private boolean editable;

    private String filterStatus = "active";

    public List<Vtm> completeVtm(String query) {
        if (query == null) {
            return new ArrayList<>();
        }
        String sql = (("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND UPPER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("query", ("%" + query.toUpperCase()) + "%");
        params.put("dep", DepartmentType.Store);
        return getFacade().findByJpql(sql, params);
    }

    public void prepareAdd() {
        current = new Vtm();
        current.setDepartmentType(DepartmentType.Store);
        selectedVtmDto = null;
        editable = true;
    }

    public void edit() {
        if ((current == null) || (current.getId() == null)) {
            JsfUtil.addErrorMessage("Please select a VTM to edit");
            return;
        }
        if (current.isInactive()) {
            JsfUtil.addWarningMessage(("Editing inactive VTM '" + current.getName()) + "'");
        }
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedVtmDto = null;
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

    private VtmFacade getFacade() {
        return ejbFacade;
    }

    public VtmFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(VtmFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Vtm getCurrent() {
        if (current == null) {
            current = new Vtm();
            current.setDepartmentType(DepartmentType.Store);
        }
        return current;
    }

    public void setCurrent(Vtm current) {
        this.current = current;
    }

    public List<Vtm> getItems() {
        if (items == null) {
            String sql = "SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND c.departmentType=:dep ";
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

    public void setItems(List<Vtm> items) {
        this.items = items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<VtmDto> getVtmDtos() {
        if (vtmDtoList == null) {
            String jpql = ((((((((("SELECT new com.divudi.core.data.dto.VtmDto(" + "v.id, ") + "v.name, ") + "v.code, ") + "v.descreption, ") + "v.instructions, ") + "v.retired, ") + "v.inactive, ") + "COALESCE(CAST(v.departmentType AS string), 'Store')) ") + "FROM Vtm v WHERE v.retired=:retired ") + "AND v.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("dep", DepartmentType.Store);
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
            vtmDtoList = (List<VtmDto>) (getFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        }
        return vtmDtoList;
    }

    public List<VtmDto> completeVtmDto(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String jpql = "SELECT new com.divudi.core.data.dto.VtmDto("
                + "v.id, "
                + "v.name, "
                + "v.code, "
                + "v.descreption, "
                + "v.instructions, "
                + "v.retired, "
                + "v.inactive) "
                + "FROM Vtm v WHERE v.retired=:retired "
                + "AND v.name LIKE :query "
                + "AND v.departmentType=:dep ";

        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("query", "%" + query + "%");
        params.put("dep", DepartmentType.Store);

        if ("active".equals(filterStatus)) {
            jpql += "AND v.inactive=:inactive ";
            params.put("inactive", false);
        } else if ("inactive".equals(filterStatus)) {
            jpql += "AND v.inactive=:inactive ";
            params.put("inactive", true);
        }

        jpql += "ORDER BY v.name";

        try {
            return (List<VtmDto>) getFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public void clearDtoCache() {
        vtmDtoList = null;
    }

    public VtmDto createVtmDto(Vtm vtm) {
        if (vtm == null) {
            return null;
        }
        return new VtmDto(vtm.getId(), vtm.getName(), vtm.getCode(), vtm.getDescreption(), vtm.getInstructions(), vtm.isRetired(), vtm.isInactive());
    }

    public List<VtmDto> getVtmDtoList() {
        return getVtmDtos();
    }

    public void setVtmDtoList(List<VtmDto> vtmDtoList) {
        this.vtmDtoList = vtmDtoList;
    }

    public VtmDto getSelectedVtmDto() {
        return selectedVtmDto;
    }

    public void setSelectedVtmDto(VtmDto selectedVtmDto) {
        this.selectedVtmDto = selectedVtmDto;

        // Re-check scope here because this setter (and the converters below) round-trip
        // on every postback, not just the initial search - without this, a submitted ID
        // for a retired or out-of-scope VTM would load straight into `current` and become
        // editable/deletable. Mirrors VtmController.isInPharmacyScope, issue #23062/#23487.
        if (selectedVtmDto != null && selectedVtmDto.getId() != null) {
            Vtm loaded = getFacade().find(selectedVtmDto.getId());
            this.current = isInStoreScope(loaded) ? loaded : null;
        } else {
            this.current = null;
        }
    }

    private static boolean isInStoreScope(Vtm vtm) {
        return vtm != null && !vtm.isRetired() && vtm.getDepartmentType() == DepartmentType.Store;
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
        storeVtmListDtos = null;
        clearDtoCache();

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
                selectedVtmDto = null;
                vtmAuditEvents = null;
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
                return "Active Store VTMs";
            case "inactive":
                return "Inactive Store VTMs";
            case "all":
                return "All Store VTMs";
            default:
                return "Active Store VTMs";
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleVtmStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleVtmStatus — see lower::lir's module docs");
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

    private Map<String, Object> createAuditMap(Vtm vtm) {
        Map<String, Object> auditData = new HashMap<>();
        if (vtm != null) {
            auditData.put("id", vtm.getId());
            auditData.put("name", vtm.getName());
            auditData.put("code", vtm.getCode());
            auditData.put("retired", vtm.isRetired());
            auditData.put("inactive", vtm.isInactive());
            auditData.put("departmentType", vtm.getDepartmentType() != null ? vtm.getDepartmentType().toString() : null);
            auditData.put("descreption", vtm.getDescreption());
            auditData.put("instructions", vtm.getInstructions());
        }
        return auditData;
    }

    public void fillVtmAuditEvents() {
        vtmAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "StoreVtm");

                vtmAuditEvents = auditEventFacade.findByJpql(jpql, params);
            } catch (Exception e) {
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        }
    }

    public String navigateToAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select a VTM first");
            return null;
        }
        fillVtmAuditEvents();
        return "/pharmacy/admin/store_vtm_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getVtmAuditEvents() {
        return vtmAuditEvents;
    }

    public void setVtmAuditEvents(List<AuditEvent> vtmAuditEvents) {
        this.vtmAuditEvents = vtmAuditEvents;
    }

    public List<VtmDto> getStoreVtmListDtos() {
        if (storeVtmListDtos == null) {
            String jpql = ((("SELECT new com.divudi.core.data.dto.VtmDto(" + "a.id, a.name, a.code, a.descreption, ") + "a.instructions, a.retired, a.inactive) ") + "FROM Vtm a ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            storeVtmListDtos = (List<VtmDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return storeVtmListDtos;
    }

    public String navigateToStoreVtmList() {
        storeVtmListDtos = null;
        getStoreVtmListDtos();
        return "/pharmacy/admin/store_vtm_list?faces-redirect=true";
    }

    private boolean validateVtm() {
        if (current == null) {
            JsfUtil.addErrorMessage("No VTM selected for validation");
            return false;
        }

        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("VTM name is required");
            return false;
        }

        if (checkVtmName(current.getName(), current)) {
            JsfUtil.addErrorMessage("A VTM with this name already exists in the "
                    + scopeDepartmentTypeOf(current) + " department");
            return false;
        }

        if (current.getCode() != null && !current.getCode().trim().isEmpty()) {
            if (checkVtmCode(current.getCode(), current)) {
                JsfUtil.addErrorMessage("A VTM with this code already exists in the "
                        + scopeDepartmentTypeOf(current) + " department");
                return false;
            }
        }

        return true;
    }

    private DepartmentType scopeDepartmentTypeOf(Vtm savingVtm) {
        DepartmentType dt = savingVtm == null ? null : savingVtm.getDepartmentType();
        return dt != null ? dt : DepartmentType.Pharmacy;
    }

    private String departmentTypeScopePredicate(DepartmentType dep) {
        return dep == DepartmentType.Pharmacy
                ? "(c.departmentType IS NULL OR c.departmentType=:dep)"
                : "c.departmentType=:dep";
    }

    public boolean checkVtmName(String name, Vtm savingVtm) {
        if (((savingVtm == null) || (name == null)) || name.trim().isEmpty()) {
            return false;
        }
        DepartmentType dep = scopeDepartmentTypeOf(savingVtm);
        Map<String, Object> params = new HashMap<>();
        String jpql = ("SELECT c FROM Vtm c WHERE c.retired=:retired AND UPPER(c.name)=:name " + "AND ") + departmentTypeScopePredicate(dep);
        if (savingVtm.getId() != null) {
            jpql += " AND c.id <> :id";
            params.put("id", savingVtm.getId());
        }
        params.put("retired", false);
        params.put("dep", dep);
        params.put("name", name.toUpperCase().trim());
        Vtm vtm = getFacade().findFirstByJpql(jpql, params);
        return vtm != null;
    }

    public boolean checkVtmCode(String code, Vtm savingVtm) {
        if (((savingVtm == null) || (code == null)) || code.trim().isEmpty()) {
            return false;
        }
        DepartmentType dep = scopeDepartmentTypeOf(savingVtm);
        Map<String, Object> params = new HashMap<>();
        String jpql = ("SELECT c FROM Vtm c WHERE c.retired=:retired AND UPPER(c.code)=:code " + "AND ") + departmentTypeScopePredicate(dep);
        if (savingVtm.getId() != null) {
            jpql += " AND c.id <> :id";
            params.put("id", savingVtm.getId());
        }
        params.put("retired", false);
        params.put("dep", dep);
        params.put("code", code.toUpperCase().trim());
        Vtm vtm = getFacade().findFirstByJpql(jpql, params);
        return vtm != null;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreVtmDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VtmControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
