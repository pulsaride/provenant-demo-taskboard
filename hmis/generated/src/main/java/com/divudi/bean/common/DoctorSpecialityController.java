package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.DoctorSpeciality;
import com.divudi.adapters.out.legacy.core.facade.DoctorSpecialityFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DoctorSpecialityController implements Serializable {

    public DoctorSpecialityController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    DoctorSpecialityFacade ejbFacade;

    List<DoctorSpeciality> selectedItems;

    private DoctorSpeciality current;

    private List<DoctorSpeciality> items = null;

    String selectText = "";

    DoctorSpeciality selected;

    public DoctorSpeciality getSelected() {
        return selected;
    }

    public void setSelected(DoctorSpeciality selected) {
        this.selected = selected;
    }

    public void deleteSelected() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }
        selected.setRetired(true);
        selected.setRetiredAt(new Date());
        selected.setRetirer(getSessionController().getLoggedUser());
        getFacade().edit(selected);
        items = null;
    }

    public void prepareCreate() {
        selected = new DoctorSpeciality();
    }

    public void updateSelected() {
        if (getSelected() == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (getSelected().getId() == null || getSelected().getId() == 0) {
            getFacade().create(selected);
        } else {
            getFacade().edit(selected);
        }
        items = null;
        getItems();
    }

    public List<DoctorSpeciality> completeSpeciality(String qry) {
        List<DoctorSpeciality> lst;
        lst = getFacade().findByJpql(("select c from DoctorSpeciality c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        return lst;
    }

    public List<DoctorSpeciality> getSelectedItems() {
        selectedItems = getFacade().findByJpql("select c from DoctorSpeciality c where c.retired=false order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new DoctorSpeciality();
    }

    public void setSelectedItems(List<DoctorSpeciality> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if(getCurrent().getName() == null || getCurrent().getName().isEmpty()){
            JsfUtil.addErrorMessage("Name is required");
            return;
        }

//        if(getCurrent().getDescription()== null || getCurrent().getDescription().isEmpty() ){
//            JsfUtil.addErrorMessage("Description is required");
//            return;
//        }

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

    public DoctorSpecialityFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(DoctorSpecialityFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public DoctorSpeciality getCurrent() {
        if (current == null) {
            current = new DoctorSpeciality();
        }
        return current;
    }

    public void setCurrent(DoctorSpeciality current) {
        this.current = current;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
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

    private DoctorSpecialityFacade getFacade() {
        return ejbFacade;
    }

    public DoctorSpeciality findDoctorSpeciality(String name, boolean createNewIfNotExists) {
        String j;
        j = "select s "
                + " from DoctorSpeciality s "
                + " where s.retired=:ret "
                + " and s.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        DoctorSpeciality ds = getFacade().findFirstByJpql(j, m);
        if (ds == null && createNewIfNotExists) {
            ds = new DoctorSpeciality();
            ds.setName(name);
            ds.setCreatedAt(new Date());
            ds.setCreater(sessionController.getLoggedUser());
            getFacade().create(ds);
        }
        return ds;
    }

    public List<DoctorSpeciality> getItems() {
        if (items == null) {
            String j;
            j = "select s from DoctorSpeciality s where s.retired=false order by s.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DoctorSpecialityControllerConverter {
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
    }
}
