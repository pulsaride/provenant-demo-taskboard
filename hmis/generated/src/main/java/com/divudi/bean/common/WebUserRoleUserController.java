package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.UserPrivilageController.PrivilegeHolder;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.TriggerSubscription;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserPrivilege;
import com.divudi.core.entity.WebUserRole;
import com.divudi.core.entity.WebUserRolePrivilege;
import com.divudi.core.entity.WebUserRoleUser;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPrivilegeFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserRoleUserFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class WebUserRoleUserController implements Serializable {

    public WebUserRoleUserController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private WebUserRoleUserFacade facade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private WebUserPrivilegeFacade webUserPrivilegeFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    private UserPrivilageController userPrivilageController;

    private WebUserRoleUser current;

    private WebUserRole webUserRole;

    private List<WebUser> users = null;

    private WebUser webUser = null;

    private List<WebUserRoleUser> roleUsers = null;

    private Institution institution;

    private Department department;

    private List<Department> departments;

    public void addUsersToDepartmentRoleWithPrivileges() {
        if (webUser == null) {
            JsfUtil.addErrorMessage("Select User");
            return;
        }
        if (webUserRole == null) {
            JsfUtil.addErrorMessage("Select Role");
            return;
        }
        if (department == null) {
            JsfUtil.addErrorMessage("Select Department");
            return;
        }
        updatePrivilegesToUserRole(webUserRole,webUser,department);
        
        JsfUtil.addSuccessMessage("Added Successfully "+ webUserRole.getName() +" Role Privileges to " + department.getName() + "Department.");
        
        clear();
        
//loadWebUserRoles();
    }

    public void clear() {
        webUserRole = null;
        department = null;
    }

    public void updatePrivilegesToUserRole(WebUserRole userRole, WebUser user, Department department) {
        List<WebUserRolePrivilege> rolePrivileges = userPrivilageController.fetchUserPrivileges(userRole);
        
        for(WebUserRolePrivilege wurp:rolePrivileges){
            Privileges p = wurp.getPrivilege();
            if (p == null) {
                continue;
            }
            userPrivilageController.addUserPrivilege(p, user, department);
        }
    }

    public void resetRolePrivileges(WebUserRoleUser roleUser) {
        WebUser user = roleUser.getWebUser();
        Department dept = roleUser.getDepartment();
        
        // Add Role Privillage
        updatePrivilegesToUserRole(roleUser.getWebUserRole(),user, dept);
        
        JsfUtil.addSuccessMessage("Reset "+ roleUser.getWebUserRole().getName() +" UserRole Privileges for " + dept.getName());
    }

    public void clearUserRolePrivileges(WebUserRoleUser roleUser) {
        List<WebUserRolePrivilege> rolePrivileges = userPrivilageController.fetchUserPrivileges(roleUser.getWebUserRole());
        if (rolePrivileges == null || rolePrivileges.isEmpty()) {
            return;
        }

        Set<Privileges> rolePrivilegeSet = new HashSet<>();
        for (WebUserRolePrivilege wurp : rolePrivileges) {
            if (wurp.getPrivilege() != null) {
                rolePrivilegeSet.add(wurp.getPrivilege());
            }
        }

        List<WebUserPrivilege> userPrivileges = userPrivilageController.loadUserPrivileges(roleUser.getWebUser(), roleUser.getDepartment());

        for (WebUserPrivilege wup : userPrivileges) {
            if (wup.getPrivilege() != null && rolePrivilegeSet.contains(wup.getPrivilege())) {
                wup.setRetired(true);
                wup.setRetiredAt(new Date());
                wup.setRetirer(sessionController.getLoggedUser());
                webUserPrivilegeFacade.edit(wup);
            }
        }
    }

    public void loadWebUserRoles() {
        roleUsers = new ArrayList<>();
        String jpql = ((("select ru " + " from WebUserRoleUser ru ") + " where ru.retired=:ret ") + " and ru.webUser=:user ") + " order by ru.id desc ";
        Map params = new HashMap();
        params.put("ret", false);
        params.put("user", webUser);
        roleUsers = getFacade().findByJpqlWithoutCache(jpql, params);
    }

    // TODO(body: retention_calls_stubbed_member:saveWebUserPrivileges)
    public void addUsers() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addUsers — see lower::lir's module docs");
    }

    public void fillDepartment() {
        departments = fillWebUserDepartments(current.getWebUser());
    }

    public List<Department> fillWebUserDepartments(WebUser wu) {
        Set<Department> departmentSet = new HashSet<>();
        String sql = ((("SELECT i.department " + " FROM WebUserDepartment i ") + " WHERE i.retired = :ret ") + " AND i.webUser = :wu ") + " ORDER BY i.department.name";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("wu", wu);
        List<Department> depts = departmentFacade.findByJpql(sql, m);
        departmentSet.addAll(depts);
        return new ArrayList<>(departmentSet);
    }

    public void fillUseRolePrivilage() {
        userPrivilageController.fillUserRolePrivileges(current.getWebUserRole());
    }

    public void fillUsers() {
        if (current.getWebUserRole() == null) {
            JsfUtil.addErrorMessage("User Role?");
        }
        Map m = new HashMap();
        String jpql = "SELECT i FROM WebUser i WHERE i.retired = :ret";
        m.put("ret", false);
        users = getFacade().findByJpql(jpql, m);
        fillRoleUsers();
        fillUseRolePrivilage();
        fillDepartment();
    }

    public boolean isUsersAlreadyAdded() {
        for (WebUser ru : users) {
            if (ru == current.getWebUser()) {
                JsfUtil.addErrorMessage("User already added");
                return true;
            }
        }
        return false;
    }

    private void fillRoleUsers() {
        roleUsers = fillRoleUsers(current.getWebUserRole());
    }

    public List<WebUserRoleUser> fillRoleUsers(WebUserRole u) {
        List<WebUserRoleUser> wus = null;
        if (u == null) {
            roleUsers = null;
            return wus;
        }
        String Jpql = (("select i " + " from WebUserRoleUser i ") + " where i.retired=:ret ") + " and i.webUserRole=:u ";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("u", u);
        wus = getFacade().findByJpql(Jpql, m);
        return wus;
    }

    public void save(WebUserRoleUser ru) {
        if (ru == null) {
            return;
        }
        if (ru.getId() != null) {
            getFacade().edit(ru);
        } else {
            getFacade().create(ru);
        }
    }

    public void removeUserRole(WebUserRoleUser roleUser) {
        if(roleUser == null){
            JsfUtil.addErrorMessage("Error in UserRole");
                return;
        }
        
        WebUserRoleUser user = facade.findWithoutCache(roleUser.getId());
        
        if (user != null) {
            clearUserRolePrivileges(user);
            user.setRetired(true);
            user.setRetiredAt(new Date());
            roleUser.setRetirer(sessionController.getLoggedUser());
            save(user);
            JsfUtil.addSuccessMessage("Removed Successfully");
        } else {
            JsfUtil.addSuccessMessage("Nothing to Remove");
        }
        loadWebUserRoles();
        clear();
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserRoleUserFacade getFacade() {
        return facade;
    }

    public void setFacade(WebUserRoleUserFacade facade) {
        this.facade = facade;
    }

    public WebUserRoleUser getCurrent() {
        if (current == null) {
            current = new WebUserRoleUser();
        }
        return current;
    }

    public void setCurrent(WebUserRoleUser current) {
        this.current = current;
    }

    public List<WebUser> getUsers() {
        if (users == null) {
            Map m = new HashMap();
            String jpql = "SELECT i FROM WebUser i WHERE i.retired = :ret";
            m.put("ret", false);
            users = getFacade().findByJpql(jpql, m);
        }
        return users;
    }

    public void setUsers(List<WebUser> users) {
        this.users = users;
    }

    public List<WebUserRoleUser> getRoleUsers() {
        return roleUsers;
    }

    public void setRoleUsers(List<WebUserRoleUser> roleUsers) {
        this.roleUsers = roleUsers;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public WebUserRole getWebUserRole() {
        return webUserRole;
    }

    public void setWebUserRole(WebUserRole webUserRole) {
        this.webUserRole = webUserRole;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class WebUserRoleUserControllerConverter {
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

    public static class UserSubscriptionOrderComparator implements Comparator<TriggerSubscription> {

        // TODO(annotation: Override)
        public int compare(TriggerSubscription o1, TriggerSubscription o2) {
            return Double.compare(o1.getOrderNumber(), o2.getOrderNumber());
        }
    }
}
