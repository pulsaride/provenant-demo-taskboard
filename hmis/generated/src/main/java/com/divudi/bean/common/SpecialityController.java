package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.DoctorSpeciality;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: specialities: DualListModel<Speciality>)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class SpecialityController implements Serializable {

    public SpecialityController() {
    }

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private SpecialityFacade ejbFacade;

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    List<Speciality> selectedItems;

    private Speciality current;

    private List<Speciality> items = null;

    String selectText = "";
    // TODO(methods_dropped_legacy_signature: getSpecialities, setSpecialities)

    // TODO(body: retention_calls_stubbed_member:toConvertSpecialities)
    public String convertSpecialities() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for convertSpecialities — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public String toConvertSpecialities() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toConvertSpecialities — see lower::lir's module docs");
    }

    public List<Speciality> completeSpeciality(String qry) {
        selectedItems = getFacade().findByJpql(("select c from Speciality c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public List<String> completeSpecialityNames(String qry) {
        Map<String, Object> m = new HashMap<>();
        m.put("q", "%" + (qry == null ? "" : qry.trim().toUpperCase()) + "%");
        return getFacade().findStringListByJpql("select distinct c.name from Speciality c"
                + " where c.retired=false and (c.name) like :q order by c.name", m);
    }

    public List<Speciality> completeDoctorSpeciality(String qry) {
        Map m = new HashMap();
        m.put("class", DoctorSpeciality.class);
        selectedItems = getFacade().findByJpql("select c from Speciality c where c.retired=false and type(c)=:class and (c.name) like '%" + qry.toUpperCase() + "%' order by c.name", m);
        return selectedItems;
    }

    public List<Speciality> completeDoctorSpeciality() {
        return completeDoctorSpeciality("");
    }

    public Speciality findSpeciality(String name, boolean createNewIfNotExists) {
        String j;
        j = "select s "
                + " from Speciality s "
                + " where s.retired=:ret "
                + " and s.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        Speciality ds = getFacade().findFirstByJpql(j, m);
        if (ds == null && createNewIfNotExists) {
            ds = new Speciality();
            ds.setName(name);
            ds.setCreatedAt(new Date());
            ds.setCreater(sessionController.getLoggedUser());
            getFacade().create(ds);
        }
        return ds;
    }

    public Speciality findSpeciality(Long id) {
        if (id == null) {
            return null;
        }
        String jpql = "select s from Speciality s where s.retired=:ret and s.id=:id";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("id", id);
        return getFacade().findFirstByJpql(jpql, params);
    }

    public Speciality findSpeciality(String idString) {
        if (idString == null || idString.trim().isEmpty()) {
            return null;
        }
        try {
            Long id = Long.parseLong(idString);
            return findSpeciality(id);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Speciality findSpeciality(Integer id) {
        if (id == null) {
            return null;
        }
        return findSpeciality(Long.valueOf(id));
    }

    public List<Speciality> getSelectedItems() {
        if (selectText.trim().equals("")) {
            selectedItems = getFacade().findByJpql("select c from Speciality c where c.retired=false order by c.name");
        } else {
            selectedItems = getFacade().findByJpql(("select c from Speciality c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        }
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Speciality();
    }

    public void setSelectedItems(List<Speciality> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    public void recreateModel() {
        items = null;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SpecialityFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(SpecialityFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Speciality getCurrent() {
        if (current == null) {
            current = new Speciality();
        }
        return current;
    }

    public void setCurrent(Speciality current) {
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

    private SpecialityFacade getFacade() {
        return ejbFacade;
    }

    public List<Speciality> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Speciality i where i.retired=false order by i.name";
            items = getFacade().findByJpql(temSql);
        }
        return items;
    }

    // getSpecialities() not reproduced: its real signature needs org.primefaces.model.DualListModel — no equivalent in the target stack.

    // setSpecialities() not reproduced: its real signature needs org.primefaces.model.DualListModel — no equivalent in the target stack.

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SpecialityControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(java.lang.Long value) {
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        private boolean isNumeric(String str) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isNumeric — see lower::lir's module docs");
        }
    }
}
