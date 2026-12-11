package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.Icon;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.UserIcon;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.UserIconFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: rootIconTreeNode: TreeNode)
// TODO(field: ui_component_library_type_not_emitted: selectedIconNodes: TreeNode[])
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserIconController implements Serializable {

    public UserIconController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private UserIconFacade ejbFacade;

    private UserIcon current;

    private List<UserIcon> userIcons = null;

    private List<Icon> icons;

    private WebUser user;

    private Icon icon;

    private Department department;

    private List<Department> departments;

    private String iconSearchText;

    private boolean iconsLoaded;
    // TODO(methods_dropped_legacy_signature: createIconTreeNodes, collapseAllIconNodes, expandIconMatches, checkIconNodes, checkIconNode, unselectIconTreeNodes, getRootIconTreeNode, setRootIconTreeNode, getSelectedIconNodes, setSelectedIconNodes)

    public void addUserIcon() {
        if (icon == null) {
            JsfUtil.addErrorMessage("Select Icon");
            return;
        }
        if (department == null) {
            JsfUtil.addErrorMessage("Select Department");
            return;
        }
        if (user == null) {
            JsfUtil.addErrorMessage("Program Error. Cannot have this page without a user. Create an issue in GitHub");
            return;
        }

        // Check for an existing icon for the same user and department
        Map<String, Object> params = new HashMap<>();
        params.put("u", user);
        params.put("i", icon);
        params.put("d", department);
        params.put("ret", false);
        String jpql = "select ui from UserIcon ui where ui.webUser=:u and ui.icon=:i and ui.department=:d and ui.retired=:ret";
        UserIcon duplicate = getFacade().findFirstByJpql(jpql, params);
        if (duplicate != null) {
            JsfUtil.addErrorMessage("Icon already added for this department");
            return;
        }

        double newOrder = getUserIcons().size() + 1;
        UserIcon existingUI = findUserIconByOrder(newOrder);

        if (existingUI == null) {
            UserIcon ui = new UserIcon();
            ui.setWebUser(user);
            ui.setIcon(icon);
            ui.setOrderNumber(newOrder);
            ui.setDepartment(department);
            save(ui);
            JsfUtil.addSuccessMessage("Save Success ");
            fillDepartmentIcon();
            reOrderUserIcons();
            // Clear selected icon after successful addition
            icon = null;
        } else {
            JsfUtil.addErrorMessage("Icon already exists at this position");
        }
    }

    public void fillDepartmentIcon() {
        if (user == null) {
            JsfUtil.addErrorMessage("User?");
            return;
        }
        if (department == null) {
            JsfUtil.addErrorMessage("Department?");
            return;
        }
        Map m = new HashMap();
        String jpql = (("SELECT i " + " FROM UserIcon i ") + " where i.webUser=:u ") + " and i.retired=:ret ";
        if (department != null) {
            jpql += " and i.department=:dep";
            m.put("dep", department);
        }
        m.put("u", user);
        m.put("ret", false);
        userIcons = getEjbFacade().findByJpql(jpql, m);
    }

    public void moveSelectedUserIconUp() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        double currentOrder = current.getOrderNumber();
        UserIcon prevIcon = findUserIconByOrder(currentOrder - 1);
        if (prevIcon != null) {
            prevIcon.setOrderNumber(currentOrder);
            current.setOrderNumber(currentOrder - 1);
            save(prevIcon);
            save(current);
        } else {
            JsfUtil.addErrorMessage("Already at the top");
        }
        fillUserIcons();
    }

    public void moveSelectedUserIconDown() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        double currentOrder = current.getOrderNumber();
        UserIcon nextIcon = findUserIconByOrder(currentOrder + 1);
        if (nextIcon != null) {
            nextIcon.setOrderNumber(currentOrder);
            current.setOrderNumber(currentOrder + 1);
            save(nextIcon);
            save(current);
        } else {
            JsfUtil.addErrorMessage("Already at the bottom");
        }
        fillUserIcons();
    }

    private UserIcon findUserIconByOrder(double order) {
        for (UserIcon ui : userIcons) {
            if (ui.getOrderNumber() == order) {
                return ui;
            }
        }
        return null;
    }

    public void reOrderUserIcons() {
        if (userIcons == null || userIcons.isEmpty()) {
            return;
        }
        double order = 0.0;
        for (UserIcon ui : userIcons) {
            ui.setOrderNumber(order++);
            save(ui);
        }
    }

    public boolean isIconAlreadyAdded() {
        for (UserIcon ui : userIcons) {
            if (ui.getIcon() == icon) {
                JsfUtil.addErrorMessage("Icon already added");
                return true;
            }
        }
        return false;
    }

    private void fillUserIcons() {
        userIcons = fillUserIcons(user, department);
    }

    public List<UserIcon> fillUserIcons(WebUser u, Department dept) {
        List<UserIcon> uis = null;
        if (u == null) {
            userIcons = null;
            return uis;
        }
        String Jpql = ((("select i " + " from UserIcon i ") + " where i.retired=:ret ") + " and i.webUser=:u ") + " and i.department=:dept ";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("u", u);
        m.put("dept", dept);
        uis = getFacade().findByJpql(Jpql, m);
        Collections.sort(uis, new UserIconOrderComparator());
        return uis;
    }

    public void save(UserIcon ui) {
        if (ui == null) {
            return;
        }
        if (ui.getId() != null) {
            getFacade().edit(ui);
        } else {
            getFacade().create(ui);
        }
    }

    private UserIconFacade getEjbFacade() {
        return ejbFacade;
    }

    // TODO(body: body_reaches_dropped_member:createIconTreeNodes)
    // TODO(annotation: PostConstruct, body_not_extracted)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    public UserIcon getCurrent() {
        if (current == null) {
            current = new UserIcon();
        }
        return current;
    }

    public void setCurrent(UserIcon current) {
        this.current = current;
        fillUserIcons();
    }

    public void removeUserIcon() {
        if (current != null) {
            current.setRetired(true);
            save(current);
            JsfUtil.addSuccessMessage("Removed Successfully");
            fillDepartmentIcon();
            reOrderUserIcons();
        } else {
            JsfUtil.addSuccessMessage("Nothing to Remove");
        }
    }

    private UserIconFacade getFacade() {
        return ejbFacade;
    }

    public List<Icon> getIcons() {
        if (icons == null) {
            icons = Arrays.stream(Icon.values())
                    .sorted(Comparator.comparing(Icon::getLabel))
                    .collect(Collectors.toList());
        }
        return icons;
    }

    public List<Icon> getFilteredIcons(String query) {
        if (query == null || query.trim().isEmpty()) {
            return Arrays.asList(Icon.values()); // Return all if no input
        }

        String[] keywords = query.toLowerCase().split("\\s+"); // Split by spaces

        return Arrays.stream(Icon.values())
                .filter(icon -> {
                    String label = icon.getLabel().toLowerCase();
                    return Arrays.stream(keywords).allMatch(label::contains);
                })
                .collect(Collectors.toList());
    }

    public WebUser getUser() {
        return user;
    }

    public void setUser(WebUser user) {
        this.user = user;
        fillDepartmentIcon();
    }

    public List<UserIcon> getUserIcons() {
        if (userIcons == null) {
            userIcons = new ArrayList<>();
        }
        return userIcons;
    }

    public void setUserIcons(List<UserIcon> userIcons) {
        this.userIcons = userIcons;
    }

    public Icon getIcon() {
        return icon;
    }

    public void setIcon(Icon icon) {
        this.icon = icon;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
        fillDepartmentIcon();
    }

    public void setDepartmentToLoggedUser() {
        if (sessionController != null && sessionController.getDepartment() != null) {
            setDepartment(sessionController.getDepartment());
            JsfUtil.addSuccessMessage("Department set to " + sessionController.getDepartment().getName());
        } else {
            JsfUtil.addErrorMessage("No department found for logged user");
        }
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    // createIconTreeNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:checkIconNodes)
    public void fillIconTreeSelections() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillIconTreeSelections — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public void saveIconsFromTree() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveIconsFromTree — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:collapseAllIconNodes)
    public void filterIcons() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterIcons — see lower::lir's module docs");
    }

    // collapseAllIconNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // expandIconMatches() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // checkIconNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // checkIconNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // unselectIconTreeNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // getRootIconTreeNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // setRootIconTreeNode() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // getSelectedIconNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    // setSelectedIconNodes() not reproduced: its real signature needs org.primefaces.model.TreeNode — no equivalent in the target stack.

    public String getIconSearchText() {
        return iconSearchText;
    }

    public void setIconSearchText(String iconSearchText) {
        this.iconSearchText = iconSearchText;
    }

    public boolean isIconsLoaded() {
        return iconsLoaded;
    }

    public void setIconsLoaded(boolean iconsLoaded) {
        this.iconsLoaded = iconsLoaded;
    }

    public static class IconHolder implements Serializable {

        public IconHolder(Icon icon, String name) {
            this.icon = icon;
            this.name = name;
        }
        private static final long serialVersionUID = 1L;
        private Icon icon;
        private String name;

        public Icon getIcon() {
            return icon;
        }

        public void setIcon(Icon icon) {
            this.icon = icon;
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
            hash = (73 * hash) + Objects.hashCode(this.icon);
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
            final IconHolder other = (IconHolder) (obj);
            return Objects.equals(this.icon, other.icon);
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UserIconConverter {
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

    public static class UserIconOrderComparator implements Comparator<UserIcon> {

        // TODO(annotation: Override)
        public int compare(UserIcon o1, UserIcon o2) {
            return Double.compare(o1.getOrderNumber(), o2.getOrderNumber());
        }
    }
}
