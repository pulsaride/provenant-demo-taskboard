package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.WebUserRole;
import com.divudi.adapters.out.legacy.core.facade.WebUserRoleFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class WebUserRoleController implements Serializable {

    public WebUserRoleController() {
    }

    @Inject
    SessionController sessionController;

    @Inject
    WebUserRoleUserController webUserRoleUserController;

    @Inject
    UserPrivilageController userPrivilageController;

    @Autowired
    @Lazy
    private WebUserRoleFacade ejbFacade;

    private WebUserRole current;

    private List<WebUserRole> items = null;

    private List<WebUserRole> activatediItems = null;

    private String comment;

    public String navigateToManageWebUserRoles() {
        items = findAllItems();
        comment = null;
        return "/admin/users/user_roles?faces-redirect=true";
    }

    public String navigateToManageWebUserRolePrivileges() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select a role");
            return null;
        }
        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Save first");
            return null;
        }
        userPrivilageController.setPrivilegesLoaded(false);
        return "/admin/users/user_role_privileges?faces-redirect=true";
    }

    public String navigateToManageWebUserRoleIcons() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select a role");
            return null;
        }
        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Save first");
            return null;
        }
        return "/admin/users/user_role_icons?faces-redirect=true";
    }

    public String navigateToManageWebUserRoleUsers() {
        if(current==null){
            JsfUtil.addErrorMessage("Select a role");
            return null;
        }
        if(current.getId()==null){
            JsfUtil.addErrorMessage("Save first");
            return null;
        }
        webUserRoleUserController.getCurrent().setWebUserRole(current);
        return "/admin/users/user_role_users?faces-redirect=true";
    }

    public String navigateToManageWebUserTriggerSubscriptions() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select a role");
            return null;
        }
        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Save first");
            return null;
        }
        return "/admin/users/user_role_subscription?faces-redirect=true";
    }

    public void toAddNewUserRole() {
        current = new WebUserRole();
    }

    public void saveCurrent() {
        if(current == null){
            JsfUtil.addErrorMessage("Error in User Role.");
            return;
        }
        
        if(current.getName() == null || current.getName().trim().isEmpty()){
            JsfUtil.addErrorMessage("Please enter a Name.");
            return;
        }
        
        if(current.getDescription()== null || current.getDescription().trim().isEmpty()){
            JsfUtil.addErrorMessage("Please enter a Description.");
            return;
        }
        
        if (isRoleNameDuplicate(current)) {
            JsfUtil.addErrorMessage("A User Role with this name already exists.");
            return;
        }
        save(current);
        items = findAllItems();
        JsfUtil.addSuccessMessage("Saved");
    }

    private boolean isRoleNameDuplicate(WebUserRole role) {
        if (((role == null) || (role.getName() == null)) || role.getName().trim().isEmpty()) {
            return false;
        }
        String jpql;
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("name", role.getName().trim());
        if (role.getId() != null) {
            jpql = (("SELECT COUNT(r) FROM WebUserRole r " + "WHERE r.retired = :ret ") + "AND lower(r.name) = lower(:name) ") + "AND r.id != :id";
            m.put("id", role.getId());
        } else {
            jpql = ("SELECT COUNT(r) FROM WebUserRole r " + "WHERE r.retired = :ret ") + "AND lower(r.name) = lower(:name)";
        }
        Long count = getFacade().findLongByJpql(jpql, m);
        return (count != null) && (count > 0);
    }

    public void deleteCurrent() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Select a user role to delete");
        }
        
        items = findAllItems();
        current = null;
    }

    public void save(WebUserRole r) {
        if(r==null){
            JsfUtil.addErrorMessage("Select the Role");
            return;
        }
        if(r.getId()==null){
            r.setCreatedAt(new Date());
            r.setCreater(sessionController.getLoggedUser());
            getFacade().create(r);
        }else{
            getFacade().edit(r);
        }
    }

    public void removeRole(WebUserRole r) {
        if(r == null){
            JsfUtil.addErrorMessage("Select the Role");
            return;
        }
        if(comment == null || comment.isEmpty()){
            JsfUtil.addErrorMessage("Comment is mandatory.");
            return;
        }
        r.setRetired(true);
        r.setRetiredAt(new Date());
        r.setRetirer(sessionController.getLoggedUser());
        r.setRetireComments(comment);
        getFacade().edit(r);
        JsfUtil.addSuccessMessage("Comment is Mandertory");
    }

    private List<WebUserRole> findAllItems() {
        String jpql = (("Select r " + " from WebUserRole r ") + " where r.retired=:ret ") + " order by r.name";
        Map m = new HashMap<>();
        m.put("ret", false);
        return getFacade().findByJpql(jpql, m);
    }

    private List<WebUserRole> findActivatedItems() {
        String jpql = ((("Select r " + " from WebUserRole r ") + " where r.retired=:ret ") + " and r.activated=:act ") + " order by r.name";
        Map m = new HashMap<>();
        m.put("ret", false);
        m.put("act", true);
        return getFacade().findByJpql(jpql, m);
    }

    public WebUserRoleFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(WebUserRoleFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserRole getCurrent() {
        return current;
    }

    public void setCurrent(WebUserRole current) {
        this.current = current;
    }

    private WebUserRoleFacade getFacade() {
        return ejbFacade;
    }

    public List<WebUserRole> getItems() {
        if (items == null) {
            items = findAllItems();
        }
        return items;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public List<WebUserRole> getActivatediItems() {
        if (activatediItems == null) {
            activatediItems = findActivatedItems();
        }
        return activatediItems;
    }

    public void setActivatediItems(List<WebUserRole> activatediItems) {
        this.activatediItems = activatediItems;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class WebUserRoleControllerConverter {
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
