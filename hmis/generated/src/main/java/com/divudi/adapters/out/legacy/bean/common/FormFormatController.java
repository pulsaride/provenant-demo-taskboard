package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.hr.HrReportController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.FormFormat;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.lab.CommonReportItem;
import com.divudi.adapters.out.legacy.core.facade.CommonReportItemFacade;
import com.divudi.adapters.out.legacy.core.facade.FormFormatFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class FormFormatController implements Serializable {

    public FormFormatController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private FormFormatFacade ejbFacade;

    List<FormFormat> selectedItems;

    private FormFormat current;

    private List<FormFormat> items = null;

    String selectText = "";

    List<Staff> staffes;

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Autowired
    @Lazy
    private CommonReportItemFacade criFacade;

    Category formCategory;

    @Inject
    HrReportController hrReportController;

    Staff staff;

    private List<CommonReportItem> formItems = null;

    public void fillStaffDetailReport() {
        if (formCategory == null) {
            JsfUtil.addErrorMessage("Form ?");
            return;
        }
        String j;
        Map m = new HashMap();
        j = "select s from Staff s where s.retired=false ";
        j += " order by s.person.name ";
        staffes = staffFacade.findByJpql(j);
        j = "SELECT i FROM CommonReportItem i where i.retired=false and i.category=:cat order by i.cssTop, i.cssLeft, i.id";
        m.put("cat", formCategory);
        formItems = criFacade.findByJpql(j, m);
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Category getFormCategory() {
        return formCategory;
    }

    public void setFormCategory(Category formCategory) {
        this.formCategory = formCategory;
    }

    public List<Staff> getStaffes() {
        return staffes;
    }

    public void setStaffes(List<Staff> staffes) {
        this.staffes = staffes;
    }

    public List<CommonReportItem> getFormItems() {
        return formItems;
    }

    public void setFormItems(List<CommonReportItem> formItems) {
        this.formItems = formItems;
    }

    public List<FormFormat> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from FormFormat c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new FormFormat();
    }

    public void setSelectedItems(List<FormFormat> selectedItems) {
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

    public FormFormatFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(FormFormatFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public FormFormat getCurrent() {
        if (current == null) {
            current = new FormFormat();
        }
        return current;
    }

    public void setCurrent(FormFormat current) {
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

    private FormFormatFacade getFacade() {
        return ejbFacade;
    }

    public List<FormFormat> getItems() {
        if (items == null) {
            String sql = "SELECT i FROM FormFormat i where i.retired=false order by i.name";
            items = getEjbFacade().findByJpql(sql);
        }
        return items;
    }

    public String navigateToManageForms() {
        return "/forms/index";
    }
}
