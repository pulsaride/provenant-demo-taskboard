package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserPrivilege;
import com.divudi.core.entity.WebUserRole;
import com.divudi.core.entity.WebUserRolePrivilege;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPrivilegeFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserRolePrivilegeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditEventService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: selectedNodes: TreeNode[])
// TODO(field: ui_component_library_type_not_emitted: rootTreeNode: TreeNode<PrivilegeHolder>)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserPrivilageController implements Serializable {

    public UserPrivilageController() {
    }

    @Autowired
    @Lazy
    private WebUserPrivilegeFacade ejbFacade;

    @Autowired
    @Lazy
    private WebUserRolePrivilegeFacade facede;

    @Autowired
    @Lazy
    DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    WebUserPrivilegeFacade webUserPrivilegeFacade;

    @Autowired
    @Lazy
    AuditEventService auditEventService;

    private static final long serialVersionUID = 1L;

    private List<WebUserPrivilege> selectedItems;

    private List<WebUserPrivilege> currentWebUserPrivileges;

    private List<WebUserRolePrivilege> selectedRoleItems;

    private List<WebUserRolePrivilege> currentWebUserRolePrivileges;

    private WebUser currentWebUser;

    private WebUserRole webUserRole;

    private Institution institution;

    private Department department;

    private List<Department> departments;

    private List<PrivilegeHolder> currentUserPrivilegeHolders;

    private boolean privilegesLoaded;

    private String searchText;

    @Inject
    SessionController sessionController;
    // TODO(methods_dropped_legacy_signature: createPrivilegeHolderTreeNodes, extractPrivileges, checkNodes, checkNode, unselectTreeNodes, collapseAll, expandMatches, getSelectedNodes, setSelectedNodes, getRootTreeNode, setRootTreeNode)

    // TODO(body: body_reaches_dropped_member:createPrivilegeHolderTreeNodes)
    // TODO(annotation: PostConstruct, body_not_extracted)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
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

    // createPrivilegeHolderTreeNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:saveWebUserPrivileges)
    public void savePrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:saveWebUserRolePrivileges)
    public void saveUserRolePrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveUserRolePrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:saveAuditEvent)
    public List<PrivilegeHolder> createPrivilegeHolders(List<WebUserPrivilege> ps) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPrivilegeHolders — see lower::lir's module docs");
    }

    public List<PrivilegeHolder> createRolePrivilegeHolders(List<WebUserRolePrivilege> ps) {
        List<PrivilegeHolder> phs = new ArrayList<>();
        if (ps == null) {
            return phs;
        }

        for (WebUserRolePrivilege tmpWup : ps) {
            if (tmpWup.getPrivilege() == null) {
                continue;
            }
            PrivilegeHolder ph = new PrivilegeHolder();
            ph.setPrivilege(tmpWup.getPrivilege());
            ph.setName(tmpWup.getPrivilege().getLabel());
            phs.add(ph);
        }
        return phs;
    }

    // TODO(body: retention_calls_stubbed_member:fillUserPrivileges)
    public void saveWebUserPrivileges(WebUser u, List<PrivilegeHolder> selected, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveWebUserPrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:extractPrivileges)
    public void saveWebUserPrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveWebUserPrivileges — see lower::lir's module docs");
    }

    // extractPrivileges() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:extractPrivileges)
    public void saveWebUserRolePrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveWebUserRolePrivileges — see lower::lir's module docs");
    }

    // checkNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // checkNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // unselectTreeNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:collapseAll)
    public void filterPrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterPrivileges — see lower::lir's module docs");
    }

    // collapseAll() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // expandMatches() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:checkNodes)
    public void fillUserPrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillUserPrivileges — see lower::lir's module docs");
    }

    public List<WebUserPrivilege> loadUserPrivileges(WebUser wu, Department dept) {
        List<WebUserPrivilege> list = new ArrayList<>();
        if (wu == null) {
            return list;
        }
        if (dept == null) {
            return list;
        }
        String jpql = (("SELECT i " + " FROM WebUserPrivilege i ") + " where i.webUser=:wu ") + " and i.department=:dep";
        Map m = new HashMap();
        m.put("wu", wu);
        m.put("dep", dept);
        list = getEjbFacade().findByJpqlWithoutCache(jpql, m);
        return list;
    }

    public void clearUserAllDepartmentPrivileges(WebUser wu, Department dept) {
        for(WebUserPrivilege wup : loadUserPrivileges(wu,dept)){
            wup.setRetired(true);
            getFacade().edit(wup);
        }
    }

    public WebUserPrivilege addUserPrivilege(Privileges prv, WebUser wu, Department dept) {
        if (prv == null) {
            return null;
        }
        if (wu == null) {
            return null;
        }
        if (dept == null) {
            return null;
        }
        String j = "SELECT i "
                + " FROM WebUserPrivilege i "
                + " where i.webUser=:wu "
                + " and i.privilege=:p "
                + " and i.department=:dep";
        Map m = new HashMap();
        m.put("wu", wu);
        m.put("p", prv);
        m.put("dep", dept);
        WebUserPrivilege wup = getEjbFacade().findFirstByJpql(j, m);
        if (wup == null) {
            wup = new WebUserPrivilege();
            wup.setDepartment(dept);
            wup.setWebUser(wu);
            wup.setPrivilege(prv);
            getFacade().create(wup);
        } else {
            wup.setRetired(false);
            getFacade().edit(wup);
        }
        return wup;
    }

    // TODO(body: retention_calls_stubbed_member:fillUserPrivileges)
    public void togglePrivilege(String privilegeName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for togglePrivilege — see lower::lir's module docs");
    }

    public void makePrivilegesNeededToBeReloaded() {
        privilegesLoaded = false;
    }

    // TODO(body: retention_calls_stubbed_member:fillUserRolePrivileges)
    public void fillUserRolePrivileges(WebUserRole u) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillUserRolePrivileges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:checkNodes)
    public void fillUserRolePrivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillUserRolePrivileges — see lower::lir's module docs");
    }

    public List<WebUserRolePrivilege> fetchUserPrivileges(WebUserRole role) {
        List<WebUserRolePrivilege> wups;
        if (role == null) {
            return null;
        }
        String j = (("SELECT i " + " FROM WebUserRolePrivilege i ") + " where i.webUserRole=:wu ") + " and i.retired=:ret ";
        Map m = new HashMap();
        m.put("wu", role);
        m.put("ret", false);
        wups = getRoleFacede().findByJpql(j, m);
        return wups;
    }

    // getSelectedNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // setSelectedNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    private WebUserPrivilegeFacade getEjbFacade() {
        return ejbFacade;
    }

    public WebUser getCurrentWebUser() {
        return currentWebUser;
    }

    public void setCurrentWebUser(WebUser currentWebUser) {
        this.currentWebUser = currentWebUser;
    }

    public List<WebUserPrivilege> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<WebUserPrivilege> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public List<WebUserRolePrivilege> getSelectedRoleItems() {
        return selectedRoleItems;
    }

    public void setSelectedRoleItems(List<WebUserRolePrivilege> selectedRoleItems) {
        this.selectedRoleItems = selectedRoleItems;
    }

    static Privileges canonicalPrivilege(Privileges p) {
        return p == Privileges.PharmacySaleWithOutStock ? Privileges.PharmacySaleWithoutStock : p;
    }

    static boolean isSamePrivilege(Privileges a, Privileges b) {
        return canonicalPrivilege(a) == canonicalPrivilege(b);
    }

    // getRootTreeNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // setRootTreeNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    private WebUserPrivilegeFacade getFacade() {
        return ejbFacade;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<PrivilegeHolder> getCurrentUserPrivilegeHolders() {
        if (currentUserPrivilegeHolders == null) {
            currentUserPrivilegeHolders = new ArrayList<>();
        }
        return currentUserPrivilegeHolders;
    }

    public void setCurrentUserPrivilegeHolders(List<PrivilegeHolder> currentUserPrivilegeHolders) {
        this.currentUserPrivilegeHolders = currentUserPrivilegeHolders;
    }

    public List<WebUserPrivilege> getCurrentWebUserPrivileges() {
        if (currentWebUserPrivileges == null) {
            currentWebUserPrivileges = new ArrayList<>();
        }
        return currentWebUserPrivileges;
    }

    public void setCurrentWebUserPrivileges(List<WebUserPrivilege> currentWebUserPrivileges) {
        this.currentWebUserPrivileges = currentWebUserPrivileges;
    }

    public List<WebUserRolePrivilege> getCurrentWebUserRolePrivileges() {
        if (currentWebUserRolePrivileges == null) {
            currentWebUserRolePrivileges = new ArrayList<>();
        }
        return currentWebUserRolePrivileges;
    }

    public void setCurrentWebUserRolePrivileges(List<WebUserRolePrivilege> currentWebUserRolePrivileges) {
        this.currentWebUserRolePrivileges = currentWebUserRolePrivileges;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public WebUserRole getWebUserRole() {
        return webUserRole;
    }

    public void setWebUserRole(WebUserRole webUserRole) {
        this.webUserRole = webUserRole;
    }

    public WebUserRolePrivilegeFacade getRoleFacede() {
        return facede;
    }

    public void setRoleFacede(WebUserRolePrivilegeFacade facede) {
        this.facede = facede;
    }

    public boolean isPrivilegesLoaded() {
        return privilegesLoaded;
    }

    public void setPrivilegesLoaded(boolean privilegesLoaded) {
        this.privilegesLoaded = privilegesLoaded;
    }

    public String getSearchText() {
        return searchText;
    }

    public void setSearchText(String searchText) {
        this.searchText = searchText;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class WebUserPrivilegeControllerConverter {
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

    public class PrivilegeHolder {

        public PrivilegeHolder() {
        }

        public PrivilegeHolder(Privileges privilege, String name) {
            this.privilege = privilege;
            this.name = name;
        }

        public PrivilegeHolder(String name) {
            this.name = name;
        }
        private Privileges privilege;
        private String name;

        public Privileges getPrivilege() {
            return privilege;
        }

        public void setPrivilege(Privileges privilege) {
            this.privilege = privilege;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        @Override
        public String toString() {
            return name;
        }

        @Override
        public int hashCode() {
            int hash = 7;
            hash = (73 * hash) + Objects.hashCode(canonicalPrivilege(this.privilege));
            return hash;
        }

        @Override
        public boolean equals(Object obj) {
            if (this == obj) {
                return true;
            }
            if (obj == null) {
                return false;
            }
            if (getClass() != obj.getClass()) {
                return false;
            }
            final PrivilegeHolder other = (PrivilegeHolder) (obj);
            return isSamePrivilege(this.privilege, other.privilege);
        }
    }
}
