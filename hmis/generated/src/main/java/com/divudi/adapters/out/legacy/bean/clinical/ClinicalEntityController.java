package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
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
public class ClinicalEntityController implements Serializable {

    public ClinicalEntityController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ClinicalEntityFacade ejbFacade;

    List<ClinicalEntity> selectedItems;

    private ClinicalEntity current;

    private List<ClinicalEntity> items = null;

    String selectText = "";

    Department department;

    private SymanticType filterSymanticType;

    public String navigateToManageClinicalEntities() {
        filterSymanticType = null;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public String navigateToManageBloodGroups() {
        filterSymanticType = SymanticType.Blood_Group;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public String navigateToManageCivilStatuses() {
        filterSymanticType = SymanticType.Civil_status;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public String navigateToManageOccupations() {
        filterSymanticType = SymanticType.Employment;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public String navigateToManageRaces() {
        filterSymanticType = SymanticType.Race;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public String navigateToManageReligions() {
        filterSymanticType = SymanticType.Religion;
        items = null;
        current = null;
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public SymanticType getFilterSymanticType() {
        return filterSymanticType;
    }

    public void setFilterSymanticType(SymanticType filterSymanticType) {
        this.filterSymanticType = filterSymanticType;
        items = null;
    }

    public String navigateToMangeSurgeries() {
        return "/emr/admin/clinical_entities?faces-redirect=true";
    }

    public ClinicalEntity findItemByName(String name, Department dept) {
        try {
            String jpql;
            Map m = new HashMap();
            jpql = "select i "
                    + " from ClinicalEntity i "
                    + " where i.retired=:ret "
                    + " and i.department=:dept "
                    + " and i.name=:name ";
            m.put("ret", false);
            m.put("name", name);
            m.put("dept", dept);
            ClinicalEntity item = getFacade().findFirstByJpql(jpql, m);
            return item;
        } catch (Exception e) {
            return null;
        }
    }

    public List<ClinicalEntity> listClinicalEntity(SymanticType type) {
        List<ClinicalEntity> c;
        Map m = new HashMap();
        m.put("t", type);
        String sql;
        sql = "select c from ClinicalEntity c where c.retired=false and c.symanticType=:t order by c.name";
        c = getFacade().findByJpql(sql, m, 10);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<ClinicalEntity> getRaces() {
        return listClinicalEntity(SymanticType.Race);
    }

    public List<ClinicalEntity> getEhnicity() {
        return listClinicalEntity(SymanticType.Religion);
    }

    public List<ClinicalEntity> getReligion() {
        return listClinicalEntity(SymanticType.Religion);
    }

    public List<ClinicalEntity> getOccupation() {
        return listClinicalEntity(SymanticType.Employment);
    }

    public List<ClinicalEntity> getBloodGroup() {
        return listClinicalEntity(SymanticType.Blood_Group);
    }

    public List<ClinicalEntity> getCivilStatus() {
        return listClinicalEntity(SymanticType.Civil_status);
    }

    public List<ClinicalEntity> getRelationships() {
        return listClinicalEntity(SymanticType.Relationships);
    }

    public List<ClinicalEntity> getSelectedItems() {
        Map m = new HashMap();
        m.put("n", ("%" + getSelectText().toUpperCase()) + "%");
        String sql;
        sql = "select c from ClinicalEntity c where c.retired=false and (c.name) like :n order by c.name";
        selectedItems = getFacade().findByJpql(sql, m);
        return selectedItems;
    }

    public void prepareAdd() {
        current = new ClinicalEntity();
        if (filterSymanticType != null) {
            current.setSymanticType(filterSymanticType);
        }
    }

    public void setSelectedItems(List<ClinicalEntity> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Saved");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Updated");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public ClinicalEntityFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ClinicalEntityFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ClinicalEntity getCurrent() {
        if (current == null) {
            current = new ClinicalEntity();
        }
        return current;
    }

    public void setCurrent(ClinicalEntity current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private ClinicalEntityFacade getFacade() {
        return ejbFacade;
    }

    public List<ClinicalEntity> getItems() {
        if (items == null) {
            Map m = new HashMap();
            String sql;
            if (filterSymanticType != null) {
                sql = "select c from ClinicalEntity c where c.retired=false and c.symanticType=:t order by c.name";
                m.put("t", filterSymanticType);
            } else {
                sql = "select c from ClinicalEntity c where c.retired=false order by c.name";
            }
            items = getFacade().findByJpql(sql, m);
        }
        return items;
    }

    public List<ClinicalEntity> completeOccupation(String qry) {
        List<ClinicalEntity> list;
        Map m = new HashMap();
        m.put("t", SymanticType.Employment);
        m.put("q", ("%" + qry) + "%");
        String jpql = ((("select c from ClinicalEntity c " + " where c.retired=false ") + " and c.symanticType=:t ") + " and c.name like :q ") + " order by c.name";
        list = getFacade().findByJpql(jpql, m);
        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ClinicalEntityConverter {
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
