package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.VtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
import com.divudi.adapters.out.legacy.core.facade.VtmFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class VtmController implements Serializable {

    public VtmController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private VtmFacade ejbFacade;

    @Autowired
    @Lazy
    private SpecialityFacade specialityFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    @Inject
    private BillBeanController billBean;

    List<Vtm> selectedItems;

    private Vtm current;

    private List<Vtm> items;

    List<Vtm> vtmList;

    private List<VtmDto> vtmDtoList;

    private VtmDto selectedVtmDto;

    private List<AuditEvent> vtmAuditEvents;

    String selectText = "";

    String bulkText = "";

    boolean billedAs;

    boolean reportedAs;

    private boolean editable;

    private List<VtmDto> pharmacyVtmListDtos;

    private String filterStatus = "active";

    public String navigateToListAllVtms() {
        return "/emr/reports/vtms?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:findAll)
    public void cleanceVTMs() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cleanceVTMs — see lower::lir's module docs");
    }

    public String cleanVTMName(String input) {
        String output = input.replaceAll("\\b\\w*[0-9#%\\W]\\w*\\b", "").trim();
        output = output.replaceAll(" +", " ");
        return output;
    }

    public String removeSpecificWords(String input, String[] wordsToRemove) {
        String output = input;

        for (String word : wordsToRemove) {
            output = output.replaceAll("\\b" + word + "\\b", "").trim();
        }

        // Remove extra spaces
        output = output.replaceAll(" +", " ");

        return output;
    }

    public String removeDuplicateWords(String input) {
        String[] words = input.split("\\s+");
        String output = String.join(" ", new LinkedHashSet<String>(Arrays.asList(words)));
        return output;
    }

    public String[] convertInputToArray(String bulkText) {
        return bulkText.split("\n");
    }

    public List<Vtm> completeVtm(String query) {
        if (query == null) {
            vtmList = new ArrayList<Vtm>();
        } else {
            String sql = (("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND UPPER(c.name) LIKE :query ") + "AND c.inactive=false ") + "ORDER BY c.name";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("query", ("%" + query.toUpperCase()) + "%");
            vtmList = getFacade().findByJpql(sql, params);
        }
        return vtmList;
    }

    public List<Vtm> completeVtmPharmacy(String query) {
        if (query == null) {
            vtmList = new ArrayList<Vtm>();
        } else {
            String sql = ((("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND UPPER(c.name) LIKE :query ") + "AND c.departmentType=:dep ") + "AND c.inactive=false ") + "ORDER BY c.name";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("query", ("%" + query.toUpperCase()) + "%");
            params.put("dep", DepartmentType.Pharmacy);
            vtmList = getFacade().findByJpql(sql, params);
        }
        return vtmList;
    }

    public Vtm findAndSaveVtmByNameAndCode(Vtm vtm) {
        String jpql;
        Map m = new HashMap();
        Vtm nvtm = null;
        if (vtm == null) {
            return null;
        } else {
            m.put("retired", false);
            m.put("name", vtm.getName());
            m.put("code", vtm.getCode());
            m.put("dep", DepartmentType.Pharmacy);
            jpql = "select c "
                    + " from Vtm c "
                    + " where c.retired=:retired "
                    + " and c.name=:name"
                    + " and c.code=:code"
                    + " and " + departmentTypeScopePredicate(DepartmentType.Pharmacy);
            List<Vtm> vtms = getFacade().findByJpql(jpql, m);
            if (vtms != null) {
                if (!vtms.isEmpty()) {
                    nvtm = vtms.get(0);
                }
            }
        }
        if (nvtm != null) {
            return nvtm;
        }
        if (vtm.getId() == null) {
            // Set unconditionally: Item.getDepartmentType() substitutes Pharmacy for a null
            // field on any PharmaceuticalItem, so a getter-based null check never fires and
            // the row would be persisted with departmentType still NULL.
            vtm.setDepartmentType(DepartmentType.Pharmacy);
            getFacade().create(vtm);
        }
        return vtm;
    }

    public Vtm findAndSaveVtmByName(String name) {
        String jpql;
        Map m = new HashMap();
        Vtm nvtm;
        if (name == null || name.trim().isEmpty()) {
            return null;
        } else {
            m.put("ret", false);
            m.put("name", name);
            m.put("dep", DepartmentType.Pharmacy);
            jpql = "select c "
                    + " from Vtm c "
                    + " where c.retired=:ret "
                    + " and c.name=:name"
                    + " and " + departmentTypeScopePredicate(DepartmentType.Pharmacy);
            nvtm = getFacade().findFirstByJpql(jpql, m);
        }
        if (nvtm == null) {
            nvtm = new Vtm();
            nvtm.setName(name);
            nvtm.setCode(CommonFunctions.nameToCode("vtm_" + name));
            nvtm.setDepartmentType(DepartmentType.Pharmacy);
            getFacade().create(nvtm);
        }
        return nvtm;
    }

    public boolean isBilledAs() {
        return billedAs;
    }

    public void setBilledAs(boolean billedAs) {
        this.billedAs = billedAs;
    }

    public boolean isReportedAs() {
        return reportedAs;
    }

    public void setReportedAs(boolean reportedAs) {
        this.reportedAs = reportedAs;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public String getBulkText() {
        return bulkText;
    }

    public void setBulkText(String bulkText) {
        this.bulkText = bulkText;
    }

    public List<Vtm> getSelectedItems() {
        if ((selectText == null) || selectText.trim().isEmpty()) {
            String sql = ("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND (c.departmentType IS NULL OR c.departmentType=:dep) ") + "ORDER BY c.name";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("dep", DepartmentType.Pharmacy);
            selectedItems = getFacade().findByJpql(sql, params);
        } else {
            String sql = (("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND UPPER(c.name) LIKE :query ") + "AND (c.departmentType IS NULL OR c.departmentType=:dep) ") + "ORDER BY c.name";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("query", ("%" + getSelectText().toUpperCase()) + "%");
            params.put("dep", DepartmentType.Pharmacy);
            selectedItems = getFacade().findByJpql(sql, params);
        }
        return selectedItems;
    }

    public void fillItems() {
        String sql = ("SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND (c.departmentType IS NULL OR c.departmentType=:dep) ") + "ORDER BY c.name";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("dep", DepartmentType.Pharmacy);
        items = getFacade().findByJpql(sql, params);
    }

    public void prepareAdd() {
        current = new Vtm();
        current.setDepartmentType(DepartmentType.Pharmacy);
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

    public void bulkUpload() {
        String[] lstLines = getBulkText().split("\\r?\\n");
        for (String s : lstLines) {
            List<String> w = Arrays.asList(s.split(","));
            try {
                String code = w.get(0);
                String ix = w.get(1);
                String ic = w.get(2);
                String f = w.get(4);
                //////// // System.out.println(code + " " + ix + " " + ic + " " + f);

                Vtm tix = new Vtm(); // TODO : Why ?
                tix.setCode(code);
                tix.setName(ix);
                tix.setDepartment(null);

            } catch (Exception ignored) {
            }
        }
    }

    public void setSelectedItems(List<Vtm> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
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
        }
        return current;
    }

    public void setCurrent(Vtm current) {
        this.current = current;
        if (current != null) {
            if (current.getBilledAs() == current) {
                billedAs = false;
            } else {
                billedAs = true;
            }
            if (current.getReportedAs() == current) {
                reportedAs = false;
            } else {
                reportedAs = true;
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private VtmFacade getFacade() {
        return ejbFacade;
    }

    public List<Vtm> getItems() {
        if (items == null) {
            String sql = "SELECT c FROM Vtm c WHERE c.retired=:retired " + "AND (c.departmentType IS NULL OR c.departmentType=:dep) ";
            Map<String, Object> params = new HashMap<>();
            params.put("retired", false);
            params.put("dep", DepartmentType.Pharmacy);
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

    public SpecialityFacade getSpecialityFacade() {
        return specialityFacade;
    }

    public void setSpecialityFacade(SpecialityFacade specialityFacade) {
        this.specialityFacade = specialityFacade;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    // TODO(body: retention_namespace_token)
    public List<VtmDto> getVtmDtos() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getVtmDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public List<VtmDto> completeVtmDto(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeVtmDto — see lower::lir's module docs");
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

    public String navigateToVtmFromDto(VtmDto dto) {
        if ((dto != null) && (dto.getId() != null)) {
            this.current = getFacade().find(dto.getId());
        }
        return "/pharmacy/admin/vtm?faces-redirect=true";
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

        // Sync with entity if DTO is selected. Re-check the same scope condition
        // completeVtmDto() already enforces (retired=false, departmentType=Pharmacy) -
        // without this, a submitted ID for a retired or out-of-scope VTM would load
        // straight into `current` and become editable/deletable, since this setter
        // (and the converter below) round-trip on every postback, not just the initial
        // search. CodeRabbit review on #23062.
        if (selectedVtmDto != null && selectedVtmDto.getId() != null) {
            Vtm loaded = getFacade().find(selectedVtmDto.getId());
            this.current = isInPharmacyScope(loaded) ? loaded : null;
        } else {
            // Clear current entity when no DTO is selected
            this.current = null;
        }
    }

    private static boolean isInPharmacyScope(Vtm vtm) {
        return vtm != null && !vtm.isRetired() && vtm.getDepartmentType() == DepartmentType.Pharmacy;
    }

    public List<AuditEvent> getVtmAuditEvents() {
        return vtmAuditEvents;
    }

    public void setVtmAuditEvents(List<AuditEvent> vtmAuditEvents) {
        this.vtmAuditEvents = vtmAuditEvents;
    }

    public void fillVtmAuditEvents() {
        vtmAuditEvents = new ArrayList<>();
        if (current != null && current.getId() != null) {
            // Use simplified query - only filter by objectId, similar to general audit page approach
            String jpql = "select a from AuditEvent a " +
                         "where a.objectId = :objectId " +
                         "order by a.eventDataTime desc";

            Map<String, Object> params = new HashMap<>();
            params.put("objectId", current.getId());

            vtmAuditEvents = auditEventFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);

            // Calculate differences for display (like the general audit page does)
            for (AuditEvent ae : vtmAuditEvents) {
                ae.calculateDifference();
            }

        }
    }

    private List<AuditEvent> getAllAuditEventsForVtm(Long vtmId) {
        String jpql = (("select a from AuditEvent a " + "where a.objectId = :id ") + "and (a.entityType = :entityType OR a.entityType is null) ") + "order by a.eventDataTime desc";
        Map<String, Object> params = new HashMap<>();
        params.put("id", vtmId);
        params.put("entityType", "Vtm");
        return auditEventFacade.findByJpql(jpql, params);
    }

    public String navigateToAuditEvents() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Please select a VTM first");
            return null;
        }

        // Load audit events for the current VTM
        fillVtmAuditEvents();

        // Navigate to audit events page
        return "/pharmacy/admin/vtm_audit_events?faces-redirect=true";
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
        pharmacyVtmListDtos = null;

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
                return "Active VTMs";
            case "inactive":
                return "Inactive VTMs";
            case "all":
                return "All VTMs";
            default:
                return "Active VTMs";
        }
    }

    public List<VtmDto> getPharmacyVtmListDtos() {
        if (pharmacyVtmListDtos == null) {
            String jpql = ((("SELECT new com.divudi.core.data.dto.VtmDto(" + "a.id, a.name, a.code, a.descreption, ") + "a.instructions, a.retired, a.inactive) ") + "FROM Vtm a ") + "WHERE a.retired=false AND a.departmentType=:dep ";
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
            pharmacyVtmListDtos = (List<VtmDto>) (getFacade().findLightsByJpql(jpql, params));
        }
        return pharmacyVtmListDtos;
    }

    public String navigateToVtmList() {
        pharmacyVtmListDtos = null;
        getPharmacyVtmListDtos();
        return "/pharmacy/admin/vtm_list?faces-redirect=true";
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
            auditData.put("descreption", vtm.getDescreption()); // Note: intentional spelling for backward compatibility
            auditData.put("instructions", vtm.getInstructions());
        }
        return auditData;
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

    private boolean validateVtm() {
        if (current == null) {
            JsfUtil.addErrorMessage("No VTM selected for validation");
            return false;
        }

        // Validate name
        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("VTM name is required");
            return false;
        }

        // Check name uniqueness
        if (checkVtmName(current.getName(), current)) {
            JsfUtil.addErrorMessage("A VTM with this name already exists in the "
                    + scopeDepartmentTypeOf(current) + " department");
            return false;
        }

        // Check code uniqueness if provided
        if (current.getCode() != null && !current.getCode().trim().isEmpty()) {
            if (checkVtmCode(current.getCode(), current)) {
                JsfUtil.addErrorMessage("A VTM with this code already exists in the "
                        + scopeDepartmentTypeOf(current) + " department");
                return false;
            }
        }

        // Validate department type consistency
        if (current.getDepartmentType() != null && current.getDepartmentType() != DepartmentType.Pharmacy) {
            JsfUtil.addWarningMessage("VTM department type should be Pharmacy for proper categorization");
        }

        return true;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VtmDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VtmControllerConverter {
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
}
