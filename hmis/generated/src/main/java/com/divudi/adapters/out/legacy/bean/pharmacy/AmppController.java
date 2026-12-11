package com.divudi.adapters.out.legacy.bean.pharmacy;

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
import com.divudi.adapters.out.legacy.core.facade.VmppFacade;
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
public class AmppController implements Serializable {

    public AmppController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private AmppFacade ejbFacade;

    private List<Ampp> selectedItems;

    private Ampp current;

    private List<Ampp> items = null;

    @Autowired
    @Lazy
    private VmppFacade vmppFacade;

    double dblValue;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    MeasurementUnit packUnit;

    private String selectText = "";

    private boolean editable;

    private AmppDto selectedAmppDto;

    private List<AmppDto> amppDtos;

    private List<AuditEvent> amppAuditEvents;

    @Inject
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private List<AmppDto> pharmacyAmppListDtos;

    private String filterStatus = "active";
    // TODO(methods_dropped_legacy_signature: searchItems)

    public MeasurementUnit getPackUnit() {
        return packUnit;
    }

    public void setPackUnit(MeasurementUnit packUnit) {
        this.packUnit = packUnit;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public double getDblValue() {
        return dblValue;
    }

    public void setDblValue(double dblValue) {
        this.dblValue = dblValue;
    }

    public List<Ampp> completeAmpp(String qry) {
        List<Ampp> a = null;
        if (qry != null) {
            String jpql = ("select c from Ampp c where c.retired=false " + "and c.departmentType=:dep ") + "and (c.name) like :qry order by c.name";
            Map<String, Object> params = new HashMap<>();
            params.put("qry", ("%" + qry.toUpperCase()) + "%");
            params.put("dep", DepartmentType.Pharmacy);
            a = getFacade().findByJpql(jpql, params);
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public List<AmppDto> getAmppDtos() {
        String jpql = ("SELECT new com.divudi.core.data.dto.AmppDto(" + "a.id, a.name, a.code, a.retired, a.inactive) ") + "FROM Ampp a WHERE a.departmentType=:dep AND a.retired=:retired ";
        Map<String, Object> params = new HashMap<>();
        params.put("dep", DepartmentType.Pharmacy);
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
        return (List<AmppDto>) (getFacade().findLightsByJpql(jpql, params));
    }

    public List<AmppDto> completeAmppDto(String query) {
        if ((query == null) || (query.trim().length() < 2)) {
            return new ArrayList<>();
        }
        String jpql = ((((("SELECT new com.divudi.core.data.dto.AmppDto(" + "a.id, a.name, a.code, a.retired, a.inactive, ") + "a.dblValue, a.amp.id, a.amp.name) ") + "FROM Ampp a ") + "WHERE (LOWER(a.name) LIKE :query ") + "OR LOWER(a.amp.name) LIKE :query) ") + "AND a.departmentType=:dep AND a.retired=:retired ";
        Map<String, Object> params = new HashMap<>();
        params.put("query", ("%" + query.toLowerCase()) + "%");
        params.put("dep", DepartmentType.Pharmacy);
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
        return (List<AmppDto>) (getFacade().findLightsByJpql(jpql, params));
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

    public void fillAmppAuditEvents() {
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId " +
                             "AND a.entityType = :entityType " +
                             "ORDER BY a.eventDataTime DESC";

                Map<String, Object> params = new HashMap<>();
                params.put("objectId", current.getId());
                params.put("entityType", "Ampp");

                amppAuditEvents = auditEventFacade.findByJpql(jpql, params);

            } catch (Exception e) {
                amppAuditEvents = new ArrayList<>();
            }
        } else {
            amppAuditEvents = new ArrayList<>();
        }
    }

    public String navigateToAmppAuditEvents() {
        fillAmppAuditEvents();
        return "/pharmacy/admin/ampp_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getAmppAuditEvents() {
        if (amppAuditEvents == null) {
            fillAmppAuditEvents();
        }
        return amppAuditEvents;
    }

    public void refreshAuditEvents() {
        amppAuditEvents = null;
        fillAmppAuditEvents();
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
        amppDtos = null; // Clear DTO cache
        pharmacyAmppListDtos = null;

        // Clear selection if current item doesn't match new filter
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
                return "Active AMPPs";
            case "inactive":
                return "Inactive AMPPs";
            case "all":
                return "All AMPPs";
            default:
                return "Active AMPPs";
        }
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

    public void prepareAdd() {
        current = new Ampp();
        current.setVmpp(new Vmpp());
        current.setDepartmentType(DepartmentType.Pharmacy);
        dblValue = 0.0;
        selectedAmppDto = null;
        amppAuditEvents = null;
        editable = true;
    }

    public void edit() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select one to edit");
            return;
        }
        if (current.getId() != null) {
            selectedAmppDto = createAmppDto(current);
        }
        editable = true;
    }

    public void cancel() {
        current = null;
        selectedAmppDto = null;
        amppAuditEvents = null;
        editable = false;
    }

    private void recreateModel() {
        items = null;
    }

    private Map<String, Object> createAuditMap(Ampp ampp) {
        Map<String, Object> auditData = new HashMap<>();
        if (ampp != null) {
            auditData.put("id", ampp.getId());
            auditData.put("name", ampp.getName());
            auditData.put("code", ampp.getCode());
            auditData.put("retired", ampp.isRetired());
            auditData.put("inactive", ampp.isInactive());
            auditData.put("departmentType", ampp.getDepartmentType() != null ?
                ampp.getDepartmentType().toString() : null);
            auditData.put("dblValue", ampp.getDblValue());
            auditData.put("ampId", ampp.getAmp() != null ? ampp.getAmp().getId() : null);
            auditData.put("ampName", ampp.getAmp() != null ? ampp.getAmp().getName() : null);
            auditData.put("vmppId", ampp.getVmpp() != null ? ampp.getVmpp().getId() : null);
        }
        return auditData;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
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
            current.setDblValue(1.0f);
        }
        return current;
    }

    public void setCurrent(Ampp current) {
        this.current = current;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private AmppFacade getFacade() {
        return ejbFacade;
    }

    public List<Ampp> getItems() {
        if (items == null) {
            String j;
            Map<String, Object> params = new HashMap<>();
            j = ("select a " + " from Ampp a ") + " where a.departmentType=:dep ";
            params.put("dep", DepartmentType.Pharmacy);
            if ("active".equals(filterStatus)) {
                j += "and a.retired=:retired and a.inactive=:inactive ";
                params.put("retired", false);
                params.put("inactive", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    j += "and a.retired=:retired and a.inactive=:inactive ";
                    params.put("retired", false);
                    params.put("inactive", true);
                } else {
                    j += "and a.retired=:retired ";
                    params.put("retired", false);
                }
            }
            j += "order by a.name";
            items = getFacade().findByJpql(j, params);
        }
        return items;
    }

    public List<Ampp> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<Ampp> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public VmppFacade getVmppFacade() {
        return vmppFacade;
    }

    public void setVmppFacade(VmppFacade vmppFacade) {
        this.vmppFacade = vmppFacade;
    }

    // searchItems() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<AmppDto> getPharmacyAmppListDtos() {
        if (pharmacyAmppListDtos == null) {
            String jpql = (((((("SELECT new com.divudi.core.data.dto.AmppDto(" + "a.id, a.name, a.code, ") + "a.retired, a.inactive, a.dblValue, ") + "pu.name, amp.id, amp.name) ") + "FROM Ampp a ") + "LEFT JOIN a.amp amp ") + "LEFT JOIN a.packUnit pu ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            pharmacyAmppListDtos = (List<AmppDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return pharmacyAmppListDtos;
    }

    public String navigateToAmppList() {
        pharmacyAmppListDtos = null;
        getPharmacyAmppListDtos();
        return "/pharmacy/admin/ampp_list?faces-redirect=true";
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AmppConverter {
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
    public static class AmppDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
