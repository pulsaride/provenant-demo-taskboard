package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.AtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Atm;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AtmFacade;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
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
public class AtmController implements Serializable {

    public AtmController() {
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

    List<Atm> selectedItems;

    private Atm current;

    private List<Atm> items;

    List<Atm> atmList;

    String selectText;

    private boolean editable;

    private AtmDto selectedAtmDto;

    private List<AtmDto> pharmacyAtmListDtos;

    private String filterStatus = "active";

    private List<AuditEvent> atmAuditEvents;

    public String navigateToListAllAtms() {
        String jpql = (("Select atm " + " from Atm atm ") + " where atm.retired=:ret ") + " order by atm.name";
        Map m = new HashMap();
        m.put("ret", false);
        items = getFacade().findByJpql(jpql, m);
        return "/emr/reports/atms?faces-redirect=trues";
    }

    public List<Atm> completeAtm(String query) {
        String sql;
        if (query == null) {
            atmList = new ArrayList<>();
        } else {
            sql = ("select c from Atm c where c.retired=false and (c.name) like '%" + query.toUpperCase()) + "%' order by c.name";
            atmList = getFacade().findByJpql(sql);
        }
        return atmList;
    }

    public Atm findAndSaveAtmByNameAndCode(Atm atm) {
        String jpql;
        Map m = new HashMap();
        Atm natm;
        if (atm == null) {
            return null;
        } else {
            m.put("ret", false);
            m.put("name", atm.getName());
            m.put("code", atm.getCode());
            jpql = "select c "
                    + " from Atm c "
                    + " where c.retired=:ret "
                    + " and c.name=:name"
                    + " and c.code=:code";
            natm = getFacade().findFirstByJpql(jpql, m);
        }
        if (natm != null) {
            return natm;
        }
        if (atm.getId() == null) {
            getFacade().create(atm);
        }
        return atm;
    }

    public Atm findAtmByName(String atm) {
        String jpql;
        Map m = new HashMap();
        Atm natm;
        if (atm == null) {
            return null;
        } else {
            m.put("ret", false);
            m.put("name", atm);
            jpql = (("select c " + " from Atm c ") + " where c.retired=:ret ") + " and c.name=:name";
            natm = getFacade().findFirstByJpql(jpql, m);
        }
        return natm;
    }

    public Atm findAndSaveAtmByNameAndCode(Atm atm, Vtm vtm) {
        String jpql;
        Map m = new HashMap();
        Atm natm;
        if (atm == null) {
            return null;
        } else {
            m.put("ret", false);
            m.put("name", atm.getName());
            m.put("code", atm.getCode());
            m.put("vtm", vtm);
            jpql = "select c "
                    + " from Atm c "
                    + " where c.retired=:ret "
                    + " and c.vtm=:vtm "
                    + " and c.name=:name"
                    + " and c.code=:code";
            natm = getFacade().findFirstByJpql(jpql, m);
        }
        if (natm != null) {
            return natm;
        }
        if (atm.getId() == null) {
            atm.setVtm(vtm);
            getFacade().create(atm);
        }
        return atm;
    }

    public List<Atm> getSelectedItems() {
        if ((selectText == null) || selectText.trim().isEmpty()) {
            selectedItems = getFacade().findByJpql("select c from Atm c where c.retired=false order by c.name");
        } else {
            String sql = ("select c from Atm c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name";
            selectedItems = getFacade().findByJpql(sql);
        }
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Atm();
        current.setDepartmentType(DepartmentType.Pharmacy);
        selectedAtmDto = null;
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
        selectedAtmDto = null;
        editable = false;
    }

    public void setSelectedItems(List<Atm> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public void saveAtm(Atm atm) {
        if(atm==null) return;

        if (atm.getId() != null) {
            getFacade().edit(atm);
        } else {
            getFacade().create(atm);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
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
        }
        return current;
    }

    public void setCurrent(Atm current) {
        this.current = current;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private AtmFacade getFacade() {
        return ejbFacade;
    }

    public List<Atm> getItems() {
        String sql = (" select c from Atm c where " + " c.retired=false ") + " order by c.name ";
        items = getFacade().findByJpql(sql);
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

    // TODO(body: retention_namespace_token)
    public List<AtmDto> getAtmDtos() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAtmDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public List<AtmDto> completeAtmDto(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeAtmDto — see lower::lir's module docs");
    }

    public void setSelectedAtmDto(AtmDto selectedAtmDto) {
        this.selectedAtmDto = selectedAtmDto;

        // Sync with entity if DTO is selected. Re-check the same scope condition
        // completeAtmDto() already enforces (retired=false, departmentType=Pharmacy) -
        // without this, a submitted ID for a retired or out-of-scope ATM would load
        // straight into `current` and become editable/deletable, since this setter
        // (and the converter below) round-trip on every postback, not just the initial
        // search. CodeRabbit review on #23062.
        if (selectedAtmDto != null && selectedAtmDto.getId() != null) {
            Atm loaded = getFacade().find(selectedAtmDto.getId());
            this.current = isInPharmacyScope(loaded) ? loaded : null;
        } else {
            // Clear current entity when no DTO is selected
            this.current = null;
        }
    }

    private static boolean isInPharmacyScope(Atm atm) {
        return atm != null && !atm.isRetired() && atm.getDepartmentType() == DepartmentType.Pharmacy;
    }

    public AtmDto getSelectedAtmDto() {
        return selectedAtmDto;
    }

    public AtmDto createAtmDto(Atm atm) {
        if (atm == null) {
            return null;
        }
        AtmDto dto = new AtmDto(
                atm.getId(),
                atm.getName(),
                atm.getCode(),
                atm.getDescreption(),
                atm.isRetired(),
                atm.getVtm() != null ? atm.getVtm().getId() : null,
                atm.getVtm() != null ? atm.getVtm().getName() : null
        );
        dto.setInactive(atm.isInactive());
        return dto;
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
        recreateModel();
        pharmacyAtmListDtos = null;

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
                return "Active ATMs";
            case "inactive":
                return "Inactive ATMs";
            case "all":
                return "All ATMs";
            default:
                return "Active ATMs";
        }
    }

    public List<AtmDto> getPharmacyAtmListDtos() {
        if (pharmacyAtmListDtos == null) {
            String jpql = (((("SELECT new com.divudi.core.data.dto.AtmDto(" + "a.id, a.name, a.code, a.descreption, ") + "a.retired, a.inactive, v.id, v.name) ") + "FROM Atm a ") + "LEFT JOIN a.vtm v ") + "WHERE a.retired=false AND a.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Pharmacy);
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
            pharmacyAtmListDtos = (List<AtmDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return pharmacyAtmListDtos;
    }

    public String navigateToAtmList() {
        pharmacyAtmListDtos = null;
        getPharmacyAtmListDtos();
        return "/pharmacy/admin/atm_list?faces-redirect=true";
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

    public String navigateToAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select an ATM first");
            return null;
        }

        // Load audit events for the current ATM
        fillAtmAuditEvents();

        // Navigate to audit events page
        return "/pharmacy/admin/atm_audit_events?faces-redirect=true";
    }

    public void fillAtmAuditEvents() {
        atmAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            // Use simplified query - only filter by objectId, similar to VTM audit approach
            String jpql = "select a from AuditEvent a "
                    + "where a.objectId = :objectId "
                    + "order by a.eventDataTime desc";

            Map<String, Object> params = new HashMap<>();
            params.put("objectId", current.getId());

            atmAuditEvents = auditEventFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);

            // Calculate differences for display (like the general audit page does)
            for (AuditEvent ae : atmAuditEvents) {
                ae.calculateDifference();
            }
        }
    }

    public List<AuditEvent> getAllAuditEventsForAtm() {
        if (current != null && current.getId() != null) {
            fillAtmAuditEvents();
        }
        return atmAuditEvents;
    }

    public List<AuditEvent> getAtmAuditEvents() {
        return atmAuditEvents;
    }

    public void setAtmAuditEvents(List<AuditEvent> atmAuditEvents) {
        this.atmAuditEvents = atmAuditEvents;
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
            auditData.put("descreption", atm.getDescreption()); // Note: intentional spelling for backward compatibility
            auditData.put("vtmId", atm.getVtm() != null ? atm.getVtm().getId() : null);
            auditData.put("vtmName", atm.getVtm() != null ? atm.getVtm().getName() : null);
        }
        return auditData;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AtmControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AtmDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
