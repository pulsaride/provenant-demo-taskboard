package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserDepartment;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserDepartmentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserDepartmentController implements Serializable {

    public UserDepartmentController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private WebUserDepartmentFacade ejbFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    List<WebUserDepartment> selectedItems;

    private WebUserDepartment current;

    private WebUser selectedUser;

    private Institution currentInstitution;

    private Institution currentSite;

    Department currentDepartment;

    private List<Department> lstDep;

    private List<Department> currentInsDepartments;

    private List<Department> selectedUserDeparment;

    private List<Institution> selectedInstitutions;

    private List<WebUserDepartment> items = null;

    String selectText = "";

    public Department getCurrentDepartment() {
        return currentDepartment;
    }

    public void setCurrentDepartment(Department currentDepartment) {
        this.currentDepartment = currentDepartment;
    }

    public void prepareAdd() {
        current = new WebUserDepartment();
    }

    public void setSelectedItems(List<WebUserDepartment> selectedItems) {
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
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getEjbFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserDepartment getCurrent() {
        if (current == null) {
            current = new WebUserDepartment();
        }
        return current;
    }

    public void setCurrent(WebUserDepartment current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    public void addDepartmentForUser() {
        if (selectedUser == null) {
            JsfUtil.addSuccessMessage("Select A User");
            return;
        }
        if (currentDepartment == null) {
            JsfUtil.addSuccessMessage("Select a Department");
            return;
        }
        if (isDepartmentAlreadyAddedForUser(selectedUser, currentDepartment)) {
            JsfUtil.addErrorMessage("Selected department is already added for this user");
            return;
        }
        WebUserDepartment d = new WebUserDepartment();
        d.setCreatedAt(Calendar.getInstance().getTime());
        ///other properties
        d.setDepartment(currentDepartment);
        d.setWebUser(selectedUser);
        getEjbFacade().create(d);
        items=null;
        currentDepartment = null;
    }

    private boolean isDepartmentAlreadyAddedForUser(WebUser user, Department department) {
        String jpql = (("select ud from WebUserDepartment ud " + "where ud.retired=:retired ") + "and ud.webUser=:user ") + "and ud.department=:department";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("user", user);
        params.put("department", department);
        return getEjbFacade().findFirstByJpql(jpql, params) != null;
    }

    public void addRouteForUser() {
        if (selectedUser == null) {
            JsfUtil.addSuccessMessage("Select A User");
            return;
        }
        if (currentDepartment == null) {
            JsfUtil.addSuccessMessage("Select a Route");
            return;
        }
        if (isDepartmentAlreadyAddedForUser(selectedUser, currentDepartment)) {
            JsfUtil.addErrorMessage("Selected route is already added for this user");
            return;
        }
        WebUserDepartment d = new WebUserDepartment();
        d.setCreatedAt(Calendar.getInstance().getTime());
        d.setDepartment(currentDepartment);
        d.setWebUser(selectedUser);
        getEjbFacade().create(d);
        items=null;
        currentDepartment = null;
    }

    public List<WebUserDepartment> fillWebUserDepartments(WebUser wu) {
        List<WebUserDepartment> tis = new ArrayList<>();
        String sql = ((("SELECT i " + " FROM WebUserDepartment i ") + " where i.retired=:ret ") + " and i.webUser=:wu ") + "  order by i.department.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("wu", wu);
        tis = getEjbFacade().findByJpql(sql, m);
        return tis;
    }

    public List<WebUserDepartment> getItems() {
        if (selectedUser == null) {
            items = new ArrayList<>();
            return items;
        }
        if (items == null) {
            items = fillWebUserDepartments(selectedUser);
        }
        return items;
    }

    public WebUserDepartmentFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(WebUserDepartmentFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public WebUser getSelectedUser() {
        return selectedUser;
    }

    public void setSelectedUser(WebUser selectedUser) {
        this.selectedUser = selectedUser;
    }

    public List<Department> getSelectedUserDeparment() {
        if (getSelectedUser() == null) {
            return new ArrayList<Department>();
        }
        String sql = ("SELECT i.department FROM WebUserDepartment i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
        selectedUserDeparment = getDepartmentFacade().findByJpql(sql);
        if (selectedUserDeparment == null) {
            selectedUserDeparment = new ArrayList<Department>();
        }
        return selectedUserDeparment;
    }

    public void setSelectedUserDeparment(List<Department> selectedUserDeparment) {
        this.selectedUserDeparment = selectedUserDeparment;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Institution> getSelectedInstitutions() {
        if (getSelectedUser() == null) {
            return new ArrayList<Institution>();
        }
        String sql = ("SELECT i.institution FROM WebUserDepartment i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
        selectedInstitutions = getInstitutionFacade().findByJpql(sql);
        if (selectedInstitutions == null) {
            selectedInstitutions = new ArrayList<Institution>();
        }
        return selectedInstitutions;
    }

    public void setSelectedInstitutions(List<Institution> selectedInstitutions) {
        this.selectedInstitutions = selectedInstitutions;
    }

    public InstitutionFacade getInstitutionFacade() {
        return institutionFacade;
    }

    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        this.institutionFacade = institutionFacade;
    }

    public Institution getCurrentInstitution() {
        return currentInstitution;
    }

    public void setCurrentInstitution(Institution currentInstitution) {
        this.currentInstitution = currentInstitution;
    }

    public void setCurrentInsDepartments(List<Department> currentInsDepartments) {
        this.currentInsDepartments = currentInsDepartments;
    }

    public List<Department> getLstDep() {
        return lstDep;
    }

    public void setLstDep(List<Department> lstDep) {
        this.lstDep = lstDep;
    }

    public void setItems(List<WebUserDepartment> items) {
        this.items = items;
    }

    public Institution getCurrentSite() {
        return currentSite;
    }

    public void setCurrentSite(Institution currentSite) {
        this.currentSite = currentSite;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DepartmentControllerConverter {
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
