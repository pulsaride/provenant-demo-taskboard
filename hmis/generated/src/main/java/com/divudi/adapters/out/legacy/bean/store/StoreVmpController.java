package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.VmpDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.VmpFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class StoreVmpController implements Serializable {

    public StoreVmpController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private VmpFacade ejbFacade;

    @Inject
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private Vmp current;

    private List<Vmp> items;

    private VmpDto selectedVmpDto;

    private List<VmpDto> vmpDtos;

    private List<VmpDto> storeVmpListDtos;

    private List<AuditEvent> vmpAuditEvents;

    private boolean editable;

    private Map<String, Object> beforeEditData;

    private String filterStatus = "active";

    public List<Vmp> completeVmp(String query) {
        if ((query == null) || query.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = (("SELECT c FROM Vmp c WHERE c.retired = false " + "AND LOWER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("query", ("%" + query.trim().toLowerCase()) + "%");
        params.put("dep", DepartmentType.Store);
        return getFacade().findByJpqlWithoutCache(jpql, params);
    }

    public void prepareAdd() {
        current = new Vmp();
        current.setDepartmentType(DepartmentType.Store);
        selectedVmpDto = null;
        vmpAuditEvents = null;
        beforeEditData = null;
        editable = true;
    }

    public void edit() {
        if ((current == null) || (current.getId() == null)) {
            JsfUtil.addErrorMessage("Please select a VMP to edit");
            return;
        }
        if (current.isInactive()) {
            JsfUtil.addWarningMessage(("Editing inactive VMP '" + current.getName()) + "'");
        }
        if (current.getId() != null) {
            selectedVmpDto = createVmpDto(current);
        }
        beforeEditData = createAuditMap(current);
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedVmpDto = null;
        vmpAuditEvents = null;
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

    private VmpFacade getFacade() {
        return ejbFacade;
    }

    public VmpFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(VmpFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Vmp getCurrent() {
        if (current == null) {
            current = new Vmp();
            current.setDepartmentType(DepartmentType.Store);
        }
        return current;
    }

    public void setCurrent(Vmp current) {
        this.current = current;
    }

    public List<Vmp> getItems() {
        if (items == null) {
            String jpql = ("select v from Vmp v " + "where v.departmentType=:dep ") + "and v.retired=:retired ";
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

    public void setItems(List<Vmp> items) {
        this.items = items;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<VmpDto> getVmpDtos() {
        if (vmpDtos == null) {
            String jpql = ("SELECT new com.divudi.core.data.dto.VmpDto(" + "v.id, v.name, v.code, v.descreption, v.retired, v.inactive) ") + "FROM Vmp v WHERE v.departmentType=:dep AND v.retired=:retired ";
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
            vmpDtos = (List<VmpDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return vmpDtos;
    }

    public List<VmpDto> completeVmpDto(String query) {
        if (query == null || query.trim().length() < 2) {
            return new ArrayList<>();
        }

        String jpql = "SELECT new com.divudi.core.data.dto.VmpDto("
                + "v.id, v.name, v.code, v.descreption, v.retired, v.inactive) "
                + "FROM Vmp v WHERE LOWER(v.name) LIKE :query "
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
            return (List<VmpDto>) getFacade().findLightsByJpql(jpql, params);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public VmpDto getSelectedVmpDto() {
        return selectedVmpDto;
    }

    public void setSelectedVmpDto(VmpDto selectedVmpDto) {
        this.selectedVmpDto = selectedVmpDto;
        if ((selectedVmpDto != null) && (selectedVmpDto.getId() != null)) {
            this.current = getFacade().find(selectedVmpDto.getId());
        } else {
            this.current = null;
        }
    }

    public VmpDto createVmpDto(Vmp vmp) {
        if (vmp == null) {
            return null;
        }
        return new VmpDto(vmp.getId(), vmp.getName(), vmp.getCode(), vmp.getDescreption(), vmp.isRetired(), vmp.isInactive());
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
        vmpDtos = null;
        storeVmpListDtos = null;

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
                selectedVmpDto = null;
                vmpAuditEvents = null;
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
                return "Active Store VMPs";
            case "inactive":
                return "Inactive Store VMPs";
            case "all":
                return "All Store VMPs";
            default:
                return "Active Store VMPs";
        }
    }

    public List<VmpDto> getStoreVmpListDtos() {
        if (storeVmpListDtos == null) {
            String jpql = (((((("SELECT new com.divudi.core.data.dto.VmpDto(" + "a.id, a.name, a.code, a.descreption, ") + "a.retired, a.inactive, v.id, v.name, ") + "df.id, df.name) ") + "FROM Vmp a ") + "LEFT JOIN a.vtm v ") + "LEFT JOIN a.dosageForm df ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            storeVmpListDtos = (List<VmpDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return storeVmpListDtos;
    }

    public String navigateToStoreVmpList() {
        storeVmpListDtos = null;
        getStoreVmpListDtos();
        return "/pharmacy/admin/store_vmp_list?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleVmpStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleVmpStatus — see lower::lir's module docs");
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

    private Map<String, Object> createAuditMap(Vmp vmp) {
        Map<String, Object> auditData = new HashMap<>();
        if (vmp != null) {
            auditData.put("id", vmp.getId());
            auditData.put("name", vmp.getName());
            auditData.put("code", vmp.getCode());
            auditData.put("retired", vmp.isRetired());
            auditData.put("inactive", vmp.isInactive());
            auditData.put("departmentType", vmp.getDepartmentType() != null
                    ? vmp.getDepartmentType().toString() : null);
            auditData.put("descreption", vmp.getDescreption());
            auditData.put("vtmId", vmp.getVtm() != null ? vmp.getVtm().getId() : null);
            auditData.put("vtmName", vmp.getVtm() != null ? vmp.getVtm().getName() : null);
            auditData.put("dosageFormId", vmp.getDosageForm() != null ? vmp.getDosageForm().getId() : null);
            auditData.put("dosageFormName", vmp.getDosageForm() != null ? vmp.getDosageForm().getName() : null);
        }
        return auditData;
    }

    public void fillVmpAuditEvents() {
        vmpAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "StoreVmp");

                vmpAuditEvents = auditEventFacade.findByJpql(jpql, params);
            } catch (Exception e) {
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        }
    }

    public String navigateToVmpAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select a VMP first");
            return null;
        }
        fillVmpAuditEvents();
        return "/pharmacy/admin/store_vmp_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getVmpAuditEvents() {
        return vmpAuditEvents;
    }

    public void setVmpAuditEvents(List<AuditEvent> vmpAuditEvents) {
        this.vmpAuditEvents = vmpAuditEvents;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreVmpDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VmpControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
