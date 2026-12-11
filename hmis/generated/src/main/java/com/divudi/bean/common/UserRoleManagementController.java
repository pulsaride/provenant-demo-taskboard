package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserRole;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserRoleFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleApplicationResult;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleAspect;
import com.divudi.adapters.out.legacy.service.UserRoleApplicationService.RoleOperation;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserRoleManagementController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final int MAX_BULK_USERS = 500;

    @Autowired
    @Lazy
    private UserRoleApplicationService userRoleApplicationService;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private WebUserRoleFacade webUserRoleFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Inject
    private SessionController sessionController;

    private WebUser currentUser;

    private WebUserRole selectedRole;

    private List<WebUserRole> roles;

    private List<Department> userDepartments;

    private List<Department> selectedDepartments;

    private boolean aspectPrivileges = true;

    private boolean aspectIcons;

    private boolean aspectSubscriptions;

    private boolean aspectLoginPage;

    private boolean updateUserRole = true;

    private String previewText;

    private List<UserRoleApplicationService.RoleApplicationResult> results;

    private WebUserRole filterRole;

    private Department filterDepartment;

    private Institution filterInstitution;

    private List<Department> allDepartments;

    private List<Institution> institutions;

    private List<WebUser> filteredUsers;

    private List<WebUser> selectedUsers;

    private volatile boolean processing;

    public String navigateToManageUserRoleDefaults(WebUser user) {
        if (user == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        currentUser = user;
        selectedRole = user.getRole();
        userDepartments = fillWebUserDepartments(user);
        selectedDepartments = new ArrayList<>();
        results = null;
        previewText = null;
        return "/admin/users/user_role_users?faces-redirect=true";
    }

    public String navigateToBulkRoleOperations() {
        filterRole = null;
        filterDepartment = null;
        filterInstitution = null;
        allDepartments = null;
        institutions = null;
        filteredUsers = null;
        selectedUsers = new ArrayList<>();
        selectedDepartments = new ArrayList<>();
        selectedRole = null;
        results = null;
        previewText = null;
        return "/admin/users/user_role_bulk_operations?faces-redirect=true";
    }

    public void saveUserRole() {
        if (processing) {
            JsfUtil.addErrorMessage("Already processing a request. Please wait.");
            return;
        }
        processing = true;
        try {
            if (currentUser == null) {
                JsfUtil.addErrorMessage("No user selected.");
                return;
            }
            currentUser.setRole(selectedRole);
            webUserFacade.edit(currentUser);
            JsfUtil.addSuccessMessage("User role saved.");
        } finally {
            processing = false;
        }
    }

    public void previewOperation(String op) {
        if (processing) {
            JsfUtil.addErrorMessage("Already processing a request. Please wait.");
            return;
        }
        processing = true;
        try {
            previewText = null;
            RoleOperation operation = parseOperation(op);
            if (operation == null) {
                JsfUtil.addErrorMessage("Unknown operation.");
                return;
            }
            if (currentUser == null) {
                JsfUtil.addErrorMessage("No user selected.");
                return;
            }
            WebUserRole effectiveRole = selectedRole != null ? selectedRole : currentUser.getRole();
            if (effectiveRole == null) {
                JsfUtil.addErrorMessage("No role available: select a role or ensure the user has a default role.");
                return;
            }
            if (selectedDepartments == null || selectedDepartments.isEmpty()) {
                JsfUtil.addErrorMessage("Select at least one department.");
                return;
            }
            Set<RoleAspect> aspects = selectedAspects();
            if (aspects == null) {
                return;
            }
            Map<RoleAspect, Long> counts = userRoleApplicationService.previewCounts(
                    operation, currentUser, effectiveRole, selectedDepartments, aspects);
            previewText = formatPreview(counts);
        } finally {
            processing = false;
        }
    }

    // TODO(body: retention_calls_stubbed_member:apply)
    public void executeResetToDefaultRole() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeResetToDefaultRole — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:apply)
    public void executeResetToSelectedRole() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeResetToSelectedRole — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeRoleOperation)
    public void executeExpand() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeExpand — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeRoleOperation)
    public void executeNarrow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeNarrow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:apply)
    private void executeRoleOperation(RoleOperation operation) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeRoleOperation — see lower::lir's module docs");
    }

    private void applyResult(RoleApplicationResult result) {
        results = java.util.Collections.singletonList(result);
        if (result.isSuccess()) {
            JsfUtil.addSuccessMessage("Applied: " + result.summary());
        } else {
            JsfUtil.addErrorMessage(result.getErrorMessage());
        }
    }

    public void fillUsersByFilter() {
        StringBuilder jpql = new StringBuilder("select u from WebUser u where u.retired=false");
        Map<String, Object> params = new HashMap<>();
        if (filterRole != null) {
            jpql.append(" and u.role=:r");
            params.put("r", filterRole);
        }
        if (filterDepartment != null) {
            jpql.append(" and u.id in (select wd.webUser.id from WebUserDepartment wd where wd.department=:d and wd.retired=false)");
            params.put("d", filterDepartment);
        }
        if (filterInstitution != null) {
            jpql.append(" and u.institution=:ins");
            params.put("ins", filterInstitution);
        }
        jpql.append(" order by u.name");
        filteredUsers = webUserFacade.findByJpql(jpql.toString(), params);
        selectedUsers = new ArrayList<>();
    }

    public void selectAllFilteredUsers() {
        selectedUsers = filteredUsers == null ? new ArrayList<>() : new ArrayList<>(filteredUsers);
    }

    // TODO(body: retention_calls_stubbed_member:applyBulk)
    public void executeBulk(String op) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeBulk — see lower::lir's module docs");
    }

    public void previewBulk(String op) {
        if (processing) {
            JsfUtil.addErrorMessage("Already processing a request. Please wait.");
            return;
        }
        processing = true;
        try {
            previewText = null;
            RoleOperation operation = parseOperation(op);
            if (operation == null) {
                JsfUtil.addErrorMessage("Unknown operation.");
                return;
            }
            if (selectedUsers == null || selectedUsers.isEmpty()) {
                JsfUtil.addErrorMessage("Select at least one user.");
                return;
            }
            if (selectedUsers.size() > MAX_BULK_USERS) {
                JsfUtil.addErrorMessage("Too many users selected (" + selectedUsers.size()
                        + "). Narrow the filter to " + MAX_BULK_USERS + " users or fewer per run.");
                return;
            }
            if (selectedDepartments == null || selectedDepartments.isEmpty()) {
                JsfUtil.addErrorMessage("Select at least one department.");
                return;
            }
            Set<RoleAspect> aspects = selectedAspects();
            if (aspects == null) {
                return;
            }
            if (selectedRole == null && operation != RoleOperation.RESET) {
                JsfUtil.addErrorMessage("Select a role.");
                return;
            }
            Map<RoleAspect, Long> totals = new EnumMap<>(RoleAspect.class);
            int usersCounted = 0;
            for (WebUser u : selectedUsers) {
                if (u == null) {
                    continue;
                }
                WebUserRole effectiveRole = selectedRole != null ? selectedRole : u.getRole();
                if (effectiveRole == null) {
                    continue;
                }
                Map<RoleAspect, Long> counts = userRoleApplicationService.previewCounts(
                        operation, u, effectiveRole, selectedDepartments, aspects);
                for (Map.Entry<RoleAspect, Long> e : counts.entrySet()) {
                    totals.merge(e.getKey(), e.getValue(), Long::sum);
                }
                usersCounted++;
            }
            previewText = usersCounted + " users; " + formatPreview(totals);
        } finally {
            processing = false;
        }
    }

    private WebUser actor() {
        return sessionController.getLoggedUser();
    }

    private RoleOperation parseOperation(String op) {
        if (op == null) {
            return null;
        }
        try {
            return RoleOperation.valueOf(op);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private Set<RoleAspect> selectedAspects() {
        Set<RoleAspect> aspects = new LinkedHashSet<>();
        if (aspectPrivileges) {
            aspects.add(RoleAspect.PRIVILEGES);
        }
        if (aspectIcons) {
            aspects.add(RoleAspect.ICONS);
        }
        if (aspectSubscriptions) {
            aspects.add(RoleAspect.SUBSCRIPTIONS);
        }
        if (aspectLoginPage) {
            aspects.add(RoleAspect.LOGIN_PAGE);
        }
        if (aspects.isEmpty()) {
            JsfUtil.addErrorMessage("Select at least one aspect (Privileges, Icons, Subscriptions, Login Page).");
            return null;
        }
        return aspects;
    }

    private String formatPreview(Map<RoleAspect, Long> counts) {
        if (counts == null || counts.isEmpty()) {
            return "No changes";
        }
        StringBuilder sb = new StringBuilder();
        appendAspect(sb, "Privileges", counts.get(RoleAspect.PRIVILEGES));
        appendAspect(sb, "Icons", counts.get(RoleAspect.ICONS));
        appendAspect(sb, "Subscriptions", counts.get(RoleAspect.SUBSCRIPTIONS));
        appendAspect(sb, "Login Page", counts.get(RoleAspect.LOGIN_PAGE));
        return sb.length() == 0 ? "No changes" : sb.toString();
    }

    private void appendAspect(StringBuilder sb, String label, Long count) {
        if (count == null) {
            return;
        }
        if (sb.length() > 0) {
            sb.append("; ");
        }
        sb.append(label).append(": ").append(count).append(" changes");
    }

    public List<Department> fillWebUserDepartments(WebUser wu) {
        Set<Department> departmentSet = new HashSet<>();
        String jpql = (((("SELECT i.department " + " FROM WebUserDepartment i ") + " WHERE i.retired = :ret ") + " AND i.webUser = :wu ") + " AND i.department.name is not null ") + " ORDER BY i.department.name";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("wu", wu);
        List<Department> depts = departmentFacade.findByJpql(jpql, m);
        departmentSet.addAll(depts);
        return new ArrayList<>(departmentSet);
    }

    public WebUser getCurrentUser() {
        return currentUser;
    }

    public void setCurrentUser(WebUser currentUser) {
        this.currentUser = currentUser;
    }

    public WebUserRole getSelectedRole() {
        return selectedRole;
    }

    public void setSelectedRole(WebUserRole selectedRole) {
        this.selectedRole = selectedRole;
    }

    public List<WebUserRole> getRoles() {
        if (roles == null) {
            roles = webUserRoleFacade.findByJpql("select r from WebUserRole r where r.retired=false order by r.name");
        }
        return roles;
    }

    public void setRoles(List<WebUserRole> roles) {
        this.roles = roles;
    }

    public List<Department> getUserDepartments() {
        return userDepartments;
    }

    public void setUserDepartments(List<Department> userDepartments) {
        this.userDepartments = userDepartments;
    }

    public List<Department> getSelectedDepartments() {
        return selectedDepartments;
    }

    public void setSelectedDepartments(List<Department> selectedDepartments) {
        this.selectedDepartments = selectedDepartments;
    }

    public boolean isAspectPrivileges() {
        return aspectPrivileges;
    }

    public void setAspectPrivileges(boolean aspectPrivileges) {
        this.aspectPrivileges = aspectPrivileges;
    }

    public boolean isAspectIcons() {
        return aspectIcons;
    }

    public void setAspectIcons(boolean aspectIcons) {
        this.aspectIcons = aspectIcons;
    }

    public boolean isAspectSubscriptions() {
        return aspectSubscriptions;
    }

    public void setAspectSubscriptions(boolean aspectSubscriptions) {
        this.aspectSubscriptions = aspectSubscriptions;
    }

    public boolean isAspectLoginPage() {
        return aspectLoginPage;
    }

    public void setAspectLoginPage(boolean aspectLoginPage) {
        this.aspectLoginPage = aspectLoginPage;
    }

    public boolean isUpdateUserRole() {
        return updateUserRole;
    }

    public void setUpdateUserRole(boolean updateUserRole) {
        this.updateUserRole = updateUserRole;
    }

    public String getPreviewText() {
        return previewText;
    }

    public void setPreviewText(String previewText) {
        this.previewText = previewText;
    }

    public List<UserRoleApplicationService.RoleApplicationResult> getResults() {
        return results;
    }

    public void setResults(List<UserRoleApplicationService.RoleApplicationResult> results) {
        this.results = results;
    }

    public WebUserRole getFilterRole() {
        return filterRole;
    }

    public void setFilterRole(WebUserRole filterRole) {
        this.filterRole = filterRole;
    }

    public Department getFilterDepartment() {
        return filterDepartment;
    }

    public void setFilterDepartment(Department filterDepartment) {
        this.filterDepartment = filterDepartment;
    }

    public Institution getFilterInstitution() {
        return filterInstitution;
    }

    public void setFilterInstitution(Institution filterInstitution) {
        this.filterInstitution = filterInstitution;
    }

    public List<Department> getAllDepartments() {
        if (allDepartments == null) {
            allDepartments = departmentFacade.findByJpql("select d from Department d where d.retired=false and d.name is not null order by d.name");
        }
        return allDepartments;
    }

    public void setAllDepartments(List<Department> allDepartments) {
        this.allDepartments = allDepartments;
    }

    public List<Institution> getInstitutions() {
        if (institutions == null) {
            institutions = institutionFacade.findByJpql("select i from Institution i where i.retired=false and i.name is not null order by i.name");
        }
        return institutions;
    }

    public void setInstitutions(List<Institution> institutions) {
        this.institutions = institutions;
    }

    public List<WebUser> getFilteredUsers() {
        return filteredUsers;
    }

    public void setFilteredUsers(List<WebUser> filteredUsers) {
        this.filteredUsers = filteredUsers;
    }

    public List<WebUser> getSelectedUsers() {
        return selectedUsers;
    }

    public void setSelectedUsers(List<WebUser> selectedUsers) {
        this.selectedUsers = selectedUsers;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UserRoleDepartmentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
