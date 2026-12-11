package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.adapters.out.legacy.bean.hr.StaffImageController;
import com.divudi.domain.core.data.Dashboard;
import com.divudi.domain.core.data.LoginPage;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.UserNotification;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserDashboard;
import com.divudi.core.entity.WebUserPasswordHistory;
import com.divudi.core.entity.WebUserPrivilege;
import com.divudi.core.entity.WebUserRole;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserDashboardFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPasswordHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPrivilegeFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserRoleFacade;
import com.divudi.core.light.common.WebUserLight;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class WebUserController implements Serializable {

    public WebUserController() {
    }

    @Autowired
    @Lazy
    private WebUserFacade ejbFacade;

    @Autowired
    @Lazy
    WebUserRoleFacade roleFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private WebUserPrivilegeFacade webUserPrevilageFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private WebUserDashboardFacade webUserDashboardFacade;

    @Autowired
    @Lazy
    private WebUserPasswordHistoryFacade webUserPasswordHistoryFacade;

    @Inject
    SessionController sessionController;

    @Inject
    SecurityController securityController;

    @Inject
    private UserPaymentSchemeController userPaymentSchemeController;

    @Inject
    private UserDepartmentController userDepartmentController;

    @Inject
    private StaffController staffController;

    @Inject
    private UserPrivilageController userPrivilageController;

    @Inject
    UserIconController userIconController;

    @Inject
    private TwoFactorAuthController twoFactorAuthController;

    @Inject
    TriggerSubscriptionController triggerSubscriptionController;

    @Inject
    UserNotificationController userNotificationController;

    @Inject
    WebUserRoleUserController webUserRoleUserController;

    @Inject
    private DrawerController drawerController;

    @Inject
    StaffImageController staffImageController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    WebUserRoleController webUserRoleController;

    @Inject
    private UserRoleManagementController userRoleManagementController;

    List<WebUser> items;

    List<WebUser> searchItems;

    private WebUser current;

    private WebUser selected;

    private WebUserLight selectedLight;

    String selectText = "";

    List<Department> departments;

    List<Institution> institutions;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    private Institution institution;

    private Institution site;

    private Department department;

    private Privileges[] currentPrivilegeses;

    Speciality speciality;

    List<WebUserPrivilege> userPrivileges;

    private List<WebUser> webUsers;

    List<WebUserLight> itemsToRemove;

    private List<WebUserLight> webUseLights;

    Staff staff;

    boolean createOnlyUser = false;

    boolean createOnlyUserForExsistingUser = false;

    private String newPassword;

    private String newPasswordConfirm;

    private Dashboard dashboard;

    private WebUserDashboard webUserDashboard;

    private List<WebUserDashboard> webUserDashboards;

    private int manageDiscountIndex;

    private int manageUsersIndex;

    private List<Department> departmentsOfSelectedUsersInstitution;

    private WebUserRole webUserRole;

    private LoginPage loginPage;

    private boolean grantAllPrivilegesToAllUsersForTesting = false;

    private boolean skipDevelopersPrivilege = true;

    private List<UserNotification> userNotifications;

    private int userNotificationCount;

    private String output;

    boolean skip;
    // TODO(methods_dropped_legacy_signature: onFlowProcess)

    public String navigateToRemoveMultipleUsers() {
        return "/admin/users/user_remove_multiple?faces-redirect=true";
    }

    public String navigateToManageUsersWithoutStaff() {
        fillLightUsersWithoutStaff();
        return "/admin/users/user_list_without_staff?faces-redirect=true";
    }

    public void removeMultipleUsers() {
        if (itemsToRemove == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        if (itemsToRemove.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        for (WebUserLight s : itemsToRemove) {
            if (s.getId() == null) {
                continue;
            }
            WebUser twu = getFacade().find(s.getId());
            if (twu == null) {
                continue;
            }
            twu.setRetired(true);
            twu.setRetireComments("Bulk Remove");
            twu.setRetirer(getSessionController().getLoggedUser());
            try {
                getFacade().edit(twu);
            } catch (Exception e) {
            }
        }
        itemsToRemove = null;
        fillLightUsers();
    }

    public void updateWebUser(WebUser webUser) {
        personFacade.edit(webUser.getWebUserPerson());
        staffFacade.edit(webUser.getStaff());
    }

    public void createWebUserDrawers() {
        String sql = (("select c from WebUser c " + " where c.retired=false ") + " c.drawer is not null ") + " order by c.drawer.name,c.webUserPerson.name";
        webUsers = getFacade().findByJpql(sql);
    }

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getInstitution() == null) {
            return new ArrayList<>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution.id=" + getInstitution().getId();
            d = getDepartmentFacade().findByJpql(sql);
        }
        return d;
    }

    public void save(WebUser wu) {
        if (wu.getId() == null) {
            getFacade().create(wu);
        } else {
            getFacade().edit(wu);
        }
    }

    public WebUser findWebUserById(Long userID) {
        if (userID == null) {
            return null;
        } else {
            return getFacade().find(userID);
        }
    }

    public String findWebUserNameWithTitleById(Long userID) {
        WebUser user = findWebUserById(userID);
        if ((user == null) || (user.getWebUserPerson() == null)) {
            return "";
        }
        return user.getWebUserPerson().getNameWithTitle();
    }

    private void refuseProtectedFlagsWithoutPrivilege(boolean wasTwoFactorRequired, boolean wasTwoFactorSmsAllowed, boolean wasServiceAccount) {
        if ((wasTwoFactorRequired != current.isTwoFactorRequired() || wasTwoFactorSmsAllowed != current.isTwoFactorSmsAllowed()
                || wasServiceAccount != current.isServiceAccount())
                && !hasPrivilege(Privileges.AdminManagingUsers.name())) {
            current.setTwoFactorRequired(wasTwoFactorRequired);
            current.setTwoFactorSmsAllowed(wasTwoFactorSmsAllowed);
            current.setServiceAccount(wasServiceAccount);
            JsfUtil.addErrorMessage("Two-factor settings were not changed. You do not have the privilege to manage users.");
        }
    }

    public void saveUser() {
        if (current == null) {
            return;
        }
        // Load the stored state before the Person is merged: Person.webUser cascades, so the merge can write the WebUser first
        WebUser saved = (current.getId() == null || current.getId() == 0) ? null : getFacade().find(current.getId());
        boolean activationChanged = saved != null && saved.isActivated() != current.isActivated();
        boolean wasTwoFactorRequired = saved != null && saved.isTwoFactorRequired();
        boolean wasTwoFactorSmsAllowed = saved != null && saved.isTwoFactorSmsAllowed();
        boolean wasServiceAccount = saved != null && saved.isServiceAccount();
        boolean openSetupWindowAfterSave = false;
        // Manage User is reached only with this privilege, but a form can be posted without the menu; check it here,
        // before the Person merge below (Person.webUser cascades) can write the submitted flags. A new user counts
        // as "was off" for every flag, so creating a user with a flag ticked needs the privilege too.
        refuseProtectedFlagsWithoutPrivilege(wasTwoFactorRequired, wasTwoFactorSmsAllowed, wasServiceAccount);
        // webUserPerson has no cascade, so Contact fields (email, mobile) must be saved on the Person itself
        Person person = current.getWebUserPerson();
        if (person != null) {
            if (person.getId() == null) {
                getPersonFacade().create(person);
            } else {
                getPersonFacade().edit(person);
            }
        }
        if (current.getId() == null || current.getId() == 0) {
            if (current.isTwoFactorRequired()) {
                if (!twoFactorAuthController.hasUsableStaffMobile(current)) {
                    current.setTwoFactorRequired(false);
                    JsfUtil.addErrorMessage("2FA was not set to Required: the staff record has no valid mobile number. Add it, then tick Required on Manage User.");
                } else {
                    // Inserted together with the user
                    current.setTwoFactorSetupWindowStartedAt(new Date());
                }
            }
            getFacade().create(current);
            if (current.isTwoFactorRequired()) {
                twoFactorAuthController.logRequiredChange(current, false);
                twoFactorAuthController.logSetupWindowOpened(current);
            }
            if (current.isServiceAccount()) {
                // New user: was=false, so this writes the audit row for the flag
                twoFactorAuthController.saveServiceAccountFlag(current, false);
            }
            JsfUtil.addSuccessMessage("Saved");
        } else {
            // Authenticator enrollment is written only by TwoFactorAuthController; don't let a stale copy overwrite it
            TwoFactorAuthController.copyEnrollment(saved, current);
            if (current.isTwoFactorRequired() && !wasTwoFactorRequired) {
                if (!twoFactorAuthController.hasUsableStaffMobile(current)) {
                    // Set-up is proved by an SMS to the staff-record mobile; without it the user could never set up
                    current.setTwoFactorRequired(false);
                    JsfUtil.addErrorMessage("2FA was not set to Required: the staff record of " + current.getName()
                            + " has no valid mobile number. Add the mobile number to the staff record first.");
                } else {
                    openSetupWindowAfterSave = true;
                }
            }
            // activatedAt records the last activation-state change, so it is also the inactive date (#25078)
            if (activationChanged) {
                current.setActivatedAt(new Date());
                current.setActivator(getSessionController().getLoggedUser());
            }
            getFacade().edit(current);
            if (wasTwoFactorRequired != current.isTwoFactorRequired() || wasTwoFactorSmsAllowed != current.isTwoFactorSmsAllowed()) {
                // The two flags are insert-only on the entity, so edit() does not write them
                twoFactorAuthController.saveAdminFlags(current, openSetupWindowAfterSave);
            }
            if (wasTwoFactorRequired != current.isTwoFactorRequired()) {
                twoFactorAuthController.logRequiredChange(current, wasTwoFactorRequired);
            }
            if (wasTwoFactorSmsAllowed != current.isTwoFactorSmsAllowed()) {
                twoFactorAuthController.logSmsAllowedChange(current, wasTwoFactorSmsAllowed);
            }
            // Insert-only on the entity, so edit() does not write it
            twoFactorAuthController.saveServiceAccountFlag(current, wasServiceAccount);
            JsfUtil.addSuccessMessage("Updated");
        }
    }

    public void removeUser() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Select a user to remove");
            return;
        }
        selected.getWebUserPerson().setRetired(true);
        selected.getWebUserPerson().setRetirer(getSessionController().getLoggedUser());
        selected.getWebUserPerson().setRetiredAt(Calendar.getInstance().getTime());
        getPersonFacade().edit(selected.getWebUserPerson());
// selected.setName(selected.getId().toString()); 
// ❌ This line is incorrect and should not be used.
// ⚠️ The username should never be altered during the retirement process.
// ✅ Preserving the original username is essential to:
//    - Prevent conflicts if a new user is later created with the same username.
//    - Allow reactivation of the same user by reversing the retirement, if needed.
        selected.setRetired(true);
        selected.setRetirer(getSessionController().getLoggedUser());
        selected.setRetiredAt(Calendar.getInstance().getTime());
        getFacade().edit(selected);
        selected = null;
        fillLightUsers();
        JsfUtil.addErrorMessage("User Removed");
    }

    public void cancelRetirement() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a retired user to revert.");
            return;
        }
        selected.getWebUserPerson().setRetired(false);
        getPersonFacade().edit(selected.getWebUserPerson());
        selected.setRetired(false);
        getFacade().edit(selected);
        selected = null;
        fillLightUsers();
        JsfUtil.addSuccessMessage("Retirement successfully reverted.");
    }

    public List<WebUser> completeUser(String qry) {
        List<WebUser> a = null;
        if (qry != null) {
            a = getFacade().findByJpql((((((((((((((("select c from WebUser c" + " where c.retired=false") + " and  (") + " c.webUserPerson.name like '%") + qry.toUpperCase()) + "%'") + " or ") + " c.code like '%") + qry.toUpperCase()) + "%'") + " or") + " c.name like '%") + qry.toUpperCase()) + "%'") + " )") + " order by c.webUserPerson.name");
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public void setUserPrivileges(List<WebUserPrivilege> userPrivileges) {
        this.userPrivileges = userPrivileges;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public boolean hasPrivilege(String privilege) {
        boolean hasPri = false;
        if (isGrantAllPrivilegesToAllUsersForTesting()) {
            return true;
        }
        if (configOptionApplicationController.getBooleanValueByKey("Disabling Developers Privileges in the System", true)) {
            if (privilege.equalsIgnoreCase("Developers")) {
                return false;
            }
        }

        if (getSessionController().getLoggedUser() == null) {
            return hasPri;
        }

        if (getSessionController().getLoggedUser().getId() == null) {
            return hasPri;
        }

        for (WebUserPrivilege w : getSessionController().getUserPrivileges()) {
            Privileges p;
            try {
                p = Privileges.valueOf(privilege);
            } catch (Exception e) {
                return hasPri;
            }
            if (w.getPrivilege() != null && UserPrivilageController.isSamePrivilege(w.getPrivilege(), p)) {
                hasPri = true;
                return hasPri;
            }
        }
        return hasPri;
    }

    public boolean checkPrivilege(WebUser user, String privilegeName, Department department) {
        if (user == null || privilegeName == null || department == null) {
            return false;
        }

        if (isGrantAllPrivilegesToAllUsersForTesting()) {
            return true;
        }

        try {
            Privileges privilege = Privileges.valueOf(privilegeName);

            // Query WebUserPrivilege table to check if this user has this privilege in this department
            String jpql = "select w from WebUserPrivilege w where w.webUser=:user and w.privilege=:privilege and w.department=:dept and w.retired=:retired";
            Map<String, Object> params = new HashMap<>();
            params.put("user", user);
            params.put("privilege", privilege);
            params.put("dept", department);
            params.put("retired", false);

            WebUserPrivilege wup = getWebUserPrevilageFacade().findFirstByJpql(jpql, params);
            return wup != null;

        } catch (IllegalArgumentException e) {
            // Invalid privilege name
            return false;
        } catch (Exception e) {
            // Any other error
            return false;
        }
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public List<Department> getDepartments() {
        if (departments == null) {
            String sql;
            if ((getInstitution() != null) && (getInstitution().getId() != null)) {
                sql = "select d from Department d where d.retired=false and d.institution.id = " + getInstitution().getId();
                departments = getDepartmentFacade().findByJpql(sql);
            }
        }
        if (departments == null) {
            departments = new ArrayList<>();
        }
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public List<Institution> getInstitutions() {
        if (institutions == null) {
            String sql;
            sql = "select i from Institution i where i.retired=false order by i.name";
            institutions = getInstitutionFacade().findByJpql(sql);
        }
        return institutions;
    }

    public void setInstitutions(List<Institution> institutions) {
        this.institutions = institutions;
        departments = null;
    }

    // onFlowProcess() not reproduced: its real signature needs org.primefaces.event.FlowEvent — no equivalent in the target stack.

    public boolean isSkip() {
        return skip;
    }

    public void setSkip(boolean skip) {
        this.skip = skip;
    }

    public List<WebUser> getItems() {
        if (items == null) {
            items = getFacade().findByJpql("Select d From WebUser d where d.retired = false order by d.webUserPerson.name");
            dycryptName();
        }

        return items;
    }

    private void dycryptName() {
        List<WebUser> temp = items;

        for (int i = 0; i < temp.size(); i++) {
            WebUser w = temp.get(i);
            w.setName((w.getName()).toLowerCase());
            temp.set(i, w);
        }

        items = temp;
    }

    public void setItems(List<WebUser> items) {
        this.items = items;
    }

    public WebUser getCurrent() {
        if (current == null) {
            current = new WebUser();
            Person p = new Person();
            current.setWebUserPerson(p);
        }
        return current;
    }

    public void setCurrent(WebUser current) {
        this.current = current;
    }

    private WebUserFacade getFacade() {
        return ejbFacade;
    }

    private void recreateModel() {
        items = null;
    }

    public void prepareAdd() {
        current = new WebUser();
    }

    public String navigateToAddNewUser() {
        setCurrent(new WebUser());
        getCurrent().setActivated(true);
        Person p = new Person();
        getCurrent().setWebUserPerson(p);
        setSpeciality(null);
        currentPrivilegeses = null;
        createOnlyUser = false;
        createOnlyUserForExsistingUser = false;
        staff = null;
        department = null;
        institution = null;
        loginPage = null;
        webUserRoleController.setActivatediItems(null);
        return "/admin/users/user_add_new?faces-redirect=true";
    }

    public SecurityController getSecurityController() {
        return securityController;
    }

    public void setSecurityController(SecurityController securityController) {
        this.securityController = securityController;
    }

    public Boolean userNameAvailable(String userName) {
        boolean available = false;
        String j;
        j = "select w from WebUser w where w.retired=false";
        List<WebUser> allUsers = getFacade().findByJpql(j);
        if (allUsers == null) {
            return false;
        }
        for (WebUser w : allUsers) {

            if (userName != null && w != null && w.getName() != null) {
                if (userName.equalsIgnoreCase((w.getName()))) {
                    //////// // System.out.println("Ift");
                    available = true;
                    return available;// ok. that is may be the issue. we will try with it ok
                }
            }
        }
        return available;
    }

    // TODO(body: retention_calls_stubbed_member:addUsers)
    public String saveNewUser() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveNewUser — see lower::lir's module docs");
    }

    public void onlyAddStaffListner() {
        createOnlyUserForExsistingUser = false;
    }

    public void onlyAddStaffForExsistingUserListner() {
        createOnlyUser = false;
    }

    public List<WebUser> getToApproveUsers() {
        String temSQL;
        temSQL = "SELECT u FROM WebUser u WHERE u.retired=false AND u.activated=false";
        return getEjbFacade().findByJpql(temSQL);
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(WebUserFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public WebUserRoleFacade getRoleFacade() {
        return roleFacade;
    }

    public void setRoleFacade(WebUserRoleFacade roleFacade) {
        this.roleFacade = roleFacade;
    }

    public List<WebUser> getSearchItems() {
        if (searchItems == null) {
            if (selectText.isEmpty()) {
                searchItems = getFacade().findAll("name", true);
            } else {
                searchItems = getFacade().findAll("name", "%" + selectText + "%",
                        true);
                if (!searchItems.isEmpty()) {
                    current = searchItems.get(0);
                } else {
                    current = null;
                }
            }
        }
        return searchItems;
    }

    public void setSearchItems(List<WebUser> searchItems) {
        this.searchItems = searchItems;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(sessionController.getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successful");
        } else {
            JsfUtil.addErrorMessage("Nothing To Delete");
        }
        recreateModel();
        getItems();
        current = null;
    }

    public String navigateToListUsers() {
        fillLightUsers();
        selectedLight = null;
        return "/admin/users/user_list?faces-redirect=true";
    }

    public String navigateToListRetiredUsers() {
        fillLightUsersRetired();
        return "/admin/users/user_list_retired?faces-redirect=true";
    }

    private void fillLightUsers() {
        HashMap<String, Object> m = new HashMap<>();
        String jpql;
        jpql = ((((((((((((("Select new com.divudi.core.light.common.WebUserLight(" + "wu.name, ") + "wu.webUserPerson.name, ") + "wu.id, ") + "wu.code, ") + "COALESCE(sp.name, ''), ") + "COALESCE(i.name, ''), ") + "COALESCE(d.name, '')) ") + "from WebUser wu ") + "left join wu.staff s ") + "left join s.person sp ") + "left join wu.institution i ") + "left join wu.department d ") + "where wu.retired=:ret ") + "order by wu.name";
        m.put("ret", false);
        webUseLights = (List<WebUserLight>) (getPersonFacade().findLightsByJpql(jpql, m));
    }

    private void fillLightUsersRetired() {
        HashMap<String, Object> m = new HashMap<>();
        String jpql;
        jpql = ((((((((((((("Select new com.divudi.core.light.common.WebUserLight(" + "wu.name, ") + "wu.webUserPerson.name, ") + "wu.id, ") + "wu.code, ") + "COALESCE(sp.name, ''), ") + "COALESCE(i.name, ''), ") + "COALESCE(d.name, '')) ") + "from WebUser wu ") + "left join wu.staff s ") + "left join s.person sp ") + "left join wu.institution i ") + "left join wu.department d ") + "where wu.retired=:ret ") + "order by wu.name";
        m.put("ret", true);
        webUseLights = (List<WebUserLight>) (getPersonFacade().findLightsByJpql(jpql, m));
    }

    private void fillLightUsersWithoutStaff() {
        HashMap<String, Object> m = new HashMap<>();
        String jpql;
        jpql = ((("Select new com.divudi.core.light.common.WebUserLight(wu.name, wu.webUserPerson.name, wu.id)" + " from WebUser wu ") + " where wu.retired=:ret ") + " and wu.staff is null ") + " order by wu.name";
        m.put("ret", false);
        webUseLights = (List<WebUserLight>) (getPersonFacade().findLightsByJpql(jpql, m));
    }

    public List<WebUser> getSelectedItems() {
        return items;
    }

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public InstitutionFacade getInstitutionFacade() {
        return institutionFacade;
    }

    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        this.institutionFacade = institutionFacade;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        departments = null;
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Privileges[] getPrivilegeses() {
        return Privileges.values();
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public WebUserPrivilegeFacade getWebUserPrevilageFacade() {
        return webUserPrevilageFacade;
    }

    public void setWebUserPrevilageFacade(WebUserPrivilegeFacade webUserPrevilageFacade) {
        this.webUserPrevilageFacade = webUserPrevilageFacade;
    }

    public Privileges[] getCurrentPrivilegeses() {
        return currentPrivilegeses;
    }

    public void setCurrentPrivilegeses(Privileges[] currentPrivilegeses) {
        this.currentPrivilegeses = currentPrivilegeses;
    }

    public List<WebUser> getWebUsers() {
        return webUsers;
    }

    public void setWebUsers(List<WebUser> webUsers) {
        this.webUsers = webUsers;
    }

    public List<WebUserLight> getItemsToRemove() {
        return itemsToRemove;
    }

    public void setItemsToRemove(List<WebUserLight> itemsToRemove) {
        this.itemsToRemove = itemsToRemove;
    }

    public boolean isCreateOnlyUser() {
        return createOnlyUser;
    }

    public void setCreateOnlyUser(boolean createOnlyUser) {
        this.createOnlyUser = createOnlyUser;
    }

    public boolean isCreateOnlyUserForExsistingUser() {
        return createOnlyUserForExsistingUser;
    }

    public void setCreateOnlyUserForExsistingUser(boolean createOnlyUserForExsistingUser) {
        this.createOnlyUserForExsistingUser = createOnlyUserForExsistingUser;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public WebUser getSelected() {
        return selected;
    }

    public void setSelected(WebUser selected) {
        this.selected = selected;
    }

    public String navigateToEditUser() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        current = selected;
        return "/admin/users/user?faces-redirect=true";
    }

    public String navigateToManageStaff() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        if (selected.getStaff() == null) {
            staff = new Staff();
            staff.setPerson(selected.getWebUserPerson());
            staffFacade.create(staff);
            selected.setStaff(staff);
            getFacade().edit(selected);
        }
        getStaffController().setCurrent(selected.getStaff());
        return "/hr/hr_staff_admin?faces-redirect=true";
    }

    public void addWebUserCodesFromUserNames() {
        output = null;
        String jpql = "select wu from WebUser wu "
                + " where wu.retired=false "
                + " and (wu.code is null or length(wu.code)=0) "
                + " and wu.name is not null and length(wu.name)>0";
        List<WebUser> users = getFacade().findByJpql(jpql);
        int updated = 0;
        if (users != null) {
            for (WebUser wu : users) {
                if (wu == null) {
                    continue;
                }
                String uname = wu.getName();
                if (uname == null) {
                    continue;
                }
                String trimmed = uname.trim();
                if (trimmed.isEmpty()) {
                    continue;
                }
                wu.setCode(trimmed);
                try {
                    getFacade().edit(wu);
                    updated++;
                } catch (Exception e) {
                    // skip and continue
                }
            }
        }
        output = "Updated web user codes: " + updated;
        JsfUtil.addSuccessMessage(output);
    }

    public void addStaffCodesFromUserCodes() {
        output = null;
        String jpql = "select wu from WebUser wu "
                + " where wu.retired=false "
                + " and wu.staff is not null "
                + " and (wu.staff.code is null or length(wu.staff.code)=0) "
                + " and wu.code is not null and length(wu.code)>0";
        List<WebUser> users = getFacade().findByJpql(jpql);
        int updated = 0;
        if (users != null) {
            for (WebUser wu : users) {
                if (wu == null) {
                    continue;
                }
                Staff s = wu.getStaff();
                if (s == null) {
                    continue;
                }
                String ucode = wu.getCode();
                if (ucode == null) {
                    continue;
                }
                String trimmed = ucode.trim();
                if (trimmed.isEmpty()) {
                    continue;
                }
                s.setCode(trimmed);
                try {
                    getStaffFacade().edit(s);
                    updated++;
                } catch (Exception e) {
                    // skip and continue
                }
            }
        }
        output = "Updated staff codes: " + updated;
        JsfUtil.addSuccessMessage(output);
    }

    public void addStaffStaffCodesFromCodes() {
        output = null;
        String jpql = "select s from Staff s "
                + " where s.retired=false "
                + " and (s.staffCode is null or length(s.staffCode)=0) "
                + " and s.code is not null and length(s.code)>0";
        List<Staff> staffList = getStaffFacade().findByJpql(jpql);
        int updated = 0;
        if (staffList != null) {
            for (Staff s : staffList) {
                if (s == null) {
                    continue;
                }
                String c = s.getCode();
                if (c == null) {
                    continue;
                }
                String trimmed = c.trim();
                if (trimmed.isEmpty()) {
                    continue;
                }
                s.setStaffCode(trimmed);
                try {
                    getStaffFacade().edit(s);
                    updated++;
                } catch (Exception e) {
                    // skip and continue
                }
            }
        }
        output = "Updated staff.staffCode: " + updated;
        JsfUtil.addSuccessMessage(output);
    }

    public String navigateToEditPasswordByAdmin() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        current = selected;
        return "/admin/users/change_password?faces-redirect=true";
    }

    public String navigateToManagePrivileges() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getUserPrivilageController().setCurrentWebUser(selected);
        getUserPrivilageController().init();
        getUserPrivilageController().setDepartments(getUserPrivilageController().fillWebUserDepartments(selected));
        getUserPrivilageController().setPrivilegesLoaded(false);
        if (getUserPrivilageController().getDepartment() == null) {
            getUserPrivilageController().setDepartment(getSessionController().getDepartment());
        }
        return "/admin/users/user_privileges?faces-redirect=true";
    }

    public String navigateToManagePaymentSchemes() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getUserPaymentSchemeController().setSelectedUser(selected);
        return "/admin/users/user_payment_schemes?faces-redirect=true";
    }

    public String navigateToManageUserIcons() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        userIconController.setUser(selected);
        userIconController.setDepartments(getUserPrivilageController().fillWebUserDepartments(selected));
        return "/admin/users/user_icons?faces-redirect=true";
    }

    public String navigateToManageUserIconsTree() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        userIconController.setUser(selected);
        userIconController.setDepartments(getUserPrivilageController().fillWebUserDepartments(selected));
        userIconController.setIconsLoaded(false);
        return "/admin/users/user_icons_tree?faces-redirect=true";
    }

    public String navigateToManageUserSubscriptions() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        triggerSubscriptionController.setUser(selected);
        triggerSubscriptionController.setDepartments(getUserPrivilageController().fillWebUserDepartments(selected));
        return "/admin/users/user_subscription?faces-redirect=true";
    }

    public String toManageSignature() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getStaffController().setCurrent(selected.getStaff());
        return "/admin/institutions/admin_staff_signature?faces-redirect=true";
    }

    public String toManageSignatureURL() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getStaffController().setCurrent(selected.getStaff());
        return "/admin/institutions/admin_staff_signature_url?faces-redirect=true";
    }

    public String navigateToManageSignature() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getStaffController().setCurrent(selected.getStaff());
        return "/admin/users/manage_user_signature?faces-redirect=true";
    }

    public String navigateToSelectedSignatureType() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        String signatureType = staffImageController.getViewImageType();
        if ((signatureType == null) || signatureType.isEmpty()) {
            JsfUtil.addErrorMessage("Please select a Type");
            return "";
        } else {
            if (signatureType.equalsIgnoreCase("URL")) {
                return toManageSignatureURL();
            } else {
                if (signatureType.equalsIgnoreCase("UPLOADIMAGE")) {
                    return toManageSignature();
                } else {
                    JsfUtil.addErrorMessage("Please select a Type");
                    return "";
                }
            }
        }
    }

    public String navigateToManageDepartments() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getUserDepartmentController().setSelectedUser(selected);
        getUserDepartmentController().setItems(getUserDepartmentController().fillWebUserDepartments(selected));
        return "/admin/users/user_department?faces-redirect=true";
    }

    public String navigateToManageRoutes() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        getUserDepartmentController().setSelectedUser(selected);
        getUserDepartmentController().setItems(getUserDepartmentController().fillWebUserDepartments(selected));
        return "/admin/users/user_routes?faces-redirect=true";
    }

    public String navigateToManageUserRole() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        return userRoleManagementController.navigateToManageUserRoleDefaults(selected);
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

    public String toManageDashboards() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        current = selected;
        listWebUserDashboards();
        return "/admin_manage_dashboards?faces-redirect=true";
    }

    public String toManageDrawers() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        current = selected;
        Drawer d = drawerController.getUsersDrawer(selected);
        drawerController.setCurrent(d);
        return "/admin/users/drawer?faces-redirect=true";
    }

    public String toManageUserPreferences() {
        if (selected == null) {
            JsfUtil.addErrorMessage("Please select a user");
            return "";
        }
        current = selected;
        return sessionController.navigateToManageWebUserPreferences(current);
    }

    public String getOutput() {
        return output;
    }

    public void setOutput(String output) {
        this.output = output;
    }

    public void addWebUserDashboard() {
        if (current == null) {
            JsfUtil.addErrorMessage("User ?");
            return;
        }

        WebUserDashboard d = new WebUserDashboard();
        d.setWebUser(selected);
        d.setDashboard(dashboard);
        d.setCreatedAt(new Date());
        d.setCreater(sessionController.getLoggedUser());
        getWebUserDashboardFacade().create(d);
        JsfUtil.addSuccessMessage("Added");
        listWebUserDashboards();
    }

    public void removeWebUserDashboard() {
        if (webUserDashboard == null) {
            JsfUtil.addErrorMessage("Dashboard ?");
            return;
        }
        WebUserDashboard d = webUserDashboard;
        d.setRetired(true);
        d.setRetiredAt(new Date());
        d.setRetirer(sessionController.getLoggedUser());
        getWebUserDashboardFacade().edit(d);
        JsfUtil.addSuccessMessage("Removed");
        listWebUserDashboards();
    }

    public List<WebUserDashboard> listWebUserDashboards(WebUser wu) {
        List<WebUserDashboard> wuds = new ArrayList<>();
        if (wu == null) {
            return wuds;
        }
        String j = (("Select d from WebUserDashboard d " + " where d.retired=false ") + " and d.webUser=:u ") + " order by d.id";
        Map m = new HashMap();
        m.put("u", wu);
        wuds = getWebUserDashboardFacade().findByJpql(j, m);
        return wuds;
    }

    public void listWebUserDashboards() {
        webUserDashboards = listWebUserDashboards(current);
    }

    public String backToViewUsers() {
        return "/admin/users/user_list";
    }

    public String backToManageSignatureType() {
        return "/admin/users/manage_user_signature?faces-redirect=true";
    }

    public String changeCurrentUserPassword() {
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Select a User");
            return "";
        }
        if (newPassword == null || newPassword.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter a password");
            return "";
        }
        if (!newPassword.equals(newPasswordConfirm)) {
            JsfUtil.addErrorMessage("Password and Re-entered password are not maching");
            return "";
        }
        if (isPasswordReused(current, newPassword)) {
            JsfUtil.addErrorMessage("Cannot reuse previous password.");
            return "";
        }
        String hashedPassword;
        hashedPassword = getSecurityController().hashAndCheck(newPassword);
        current.setWebUserPassword(hashedPassword);
        current.setNeedToResetPassword(false);
        current.setLastPasswordResetAt(new Date());
        getFacade().editAndCommit(current);
        WebUserPasswordHistory wh = new WebUserPasswordHistory();
        wh.setWebUser(current);
        wh.setPassword(hashedPassword);
        wh.setCreater(sessionController.getLoggedUser());
        wh.setCreatedAt(new Date());
        webUserPasswordHistoryFacade.create(wh);
        
        // Purge old password history entries beyond the configured limit
        purgeOldPasswordHistory(current);
        
        JsfUtil.addSuccessMessage("Password changed");
        return navigateToListUsers();
    }

    public String forceChangePasswordOnNextLogin() {
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Select a User");
            return "";
        }
        current.setNeedToResetPassword(true);
        getFacade().edit(current);
        JsfUtil.addSuccessMessage("Password Reset Requested");
        return navigateToListUsers();
    }

    public String reverseChangePasswordOnNextLogin() {
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Select a User");
            return "";
        }
        current.setNeedToResetPassword(false);
        getFacade().edit(current);
        JsfUtil.addSuccessMessage("Password Reset Request Cancelled");
        return navigateToListUsers();
    }

    public UserPaymentSchemeController getUserPaymentSchemeController() {
        return userPaymentSchemeController;
    }

    public UserDepartmentController getUserDepartmentController() {
        return userDepartmentController;
    }

    public StaffController getStaffController() {
        return staffController;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }

    public String getNewPasswordConfirm() {
        return newPasswordConfirm;
    }

    public void setNewPasswordConfirm(String newPasswordConfirm) {
        this.newPasswordConfirm = newPasswordConfirm;
    }

    public UserPrivilageController getUserPrivilageController() {
        return userPrivilageController;
    }

    public Dashboard getDashboard() {
        return dashboard;
    }

    public void setDashboard(Dashboard dashboard) {
        this.dashboard = dashboard;
    }

    public WebUserDashboard getWebUserDashboard() {
        return webUserDashboard;
    }

    public void setWebUserDashboard(WebUserDashboard webUserDashboard) {
        this.webUserDashboard = webUserDashboard;
    }

    public List<WebUserDashboard> getWebUserDashboards() {
        return webUserDashboards;
    }

    public void setWebUserDashboards(List<WebUserDashboard> webUserDashboards) {
        this.webUserDashboards = webUserDashboards;
    }

    public WebUserDashboardFacade getWebUserDashboardFacade() {
        return webUserDashboardFacade;
    }

    public WebUserPasswordHistoryFacade getWebUserPasswordHistoryFacade() {
        return webUserPasswordHistoryFacade;
    }

    public void setWebUserPasswordHistoryFacade(WebUserPasswordHistoryFacade webUserPasswordHistoryFacade) {
        this.webUserPasswordHistoryFacade = webUserPasswordHistoryFacade;
    }

    public List<Department> getDepartmentsOfSelectedUsersInstitution() {
        departmentsOfSelectedUsersInstitution = new ArrayList<>();
        if (getCurrent() == null) {
            return departmentsOfSelectedUsersInstitution;
        }
        if (getCurrent().getInstitution() == null) {
            return departmentsOfSelectedUsersInstitution;
        }
        String jpql = ((("select d " + " from Department d ") + " where d.retired=false ") + " and d.institution=:ins ") + " order by d.name";
        Map m = new HashMap();
        m.put("ins", getCurrent().getInstitution());
        departmentsOfSelectedUsersInstitution = getDepartmentFacade().findByJpql(jpql, m);
        return departmentsOfSelectedUsersInstitution;
    }

    public void setDepartmentsOfSelectedUsersInstitution(List<Department> departmentsOfSelectedUsersInstitution) {
        this.departmentsOfSelectedUsersInstitution = departmentsOfSelectedUsersInstitution;
    }

    public int getManageUsersIndex() {
        return manageUsersIndex;
    }

    public void setManageUsersIndex(int manageUsersIndex) {
        this.manageUsersIndex = manageUsersIndex;
    }

    public int getManageDiscountIndex() {
        return manageDiscountIndex;
    }

    public void setManageDiscountIndex(int manageDiscountIndex) {
        this.manageDiscountIndex = manageDiscountIndex;
    }

    public String navigateToManageUsers() {
        return "/admin/users/index?faces-redirect=true";
    }

    public List<WebUserLight> getWebUseLights() {
        return webUseLights;
    }

    public void setWebUseLights(List<WebUserLight> webUseLights) {
        this.webUseLights = webUseLights;
    }

    public WebUserLight getSelectedLight() {
        return selectedLight;
    }

    public void setSelectedLight(WebUserLight selectedLight) {
        if (selectedLight != null) {
            selected = getFacade().find(selectedLight.getId());
        } else {
            selected = null;
        }
        this.selectedLight = selectedLight;
    }

    public WebUserRole getWebUserRole() {
        return webUserRole;
    }

    public void setWebUserRole(WebUserRole webUserRole) {
        this.webUserRole = webUserRole;
    }

    public LoginPage getLoginPage() {
        return loginPage;
    }

    public void setLoginPage(LoginPage loginPage) {
        this.loginPage = loginPage;
    }

    public boolean isGrantAllPrivilegesToAllUsersForTesting() {
        return grantAllPrivilegesToAllUsersForTesting
                && !configOptionApplicationController.isAuthenticatorAppTwoFactorLoginEnabled();
    }

    public void setGrantAllPrivilegesToAllUsersForTesting(boolean grantAllPrivilegesToAllUsersForTesting) {
        if (grantAllPrivilegesToAllUsersForTesting && configOptionApplicationController.isAuthenticatorAppTwoFactorLoginEnabled()) {
            this.grantAllPrivilegesToAllUsersForTesting = false;
            return;
        }
        this.grantAllPrivilegesToAllUsersForTesting = grantAllPrivilegesToAllUsersForTesting;
    }

    public DrawerController getDrawerController() {
        return drawerController;
    }

    public void setDrawerController(DrawerController drawerController) {
        this.drawerController = drawerController;
    }

    public boolean isSkipDevelopersPrivilege() {
        return skipDevelopersPrivilege;
    }

    public void setSkipDevelopersPrivilege(boolean skipDevelopersPrivilege) {
        this.skipDevelopersPrivilege = skipDevelopersPrivilege;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public List<UserNotification> getUserNotifications() {
        return userNotifications;
    }

    public void setUserNotifications(List<UserNotification> userNotifications) {
        this.userNotifications = userNotifications;
    }

    public int getUserNotificationCount() {
        return 0;
    }

    public void setUserNotificationCount(int userNotificationCount) {
        this.userNotificationCount = userNotificationCount;
    }

    private boolean isPasswordReused(WebUser user, String newPassword) {
        if (!configOptionApplicationController.isPreventPasswordReuse()) {
            return false;
        }
        
        int historyLimit = configOptionApplicationController.getPasswordHistoryLimit();
        Map<String, Object> m = new HashMap<>();
        m.put("u", user);
        
        // Get recent password history entries within the limit, ordered by creation date descending
        String jpql = "select h from WebUserPasswordHistory h where h.retired=false and h.webUser=:u order by h.createdAt desc";
        List<WebUserPasswordHistory> hs = webUserPasswordHistoryFacade.findByJpql(jpql, m, historyLimit);
        
        for (WebUserPasswordHistory h : hs) {
            if (SecurityController.matchPassword(newPassword, h.getPassword())) {
                return true;
            }
        }
        if (SecurityController.matchPassword(newPassword, user.getWebUserPassword())) {
            return true;
        }
        return false;
    }

    private void purgeOldPasswordHistory(WebUser user) {
        if (!configOptionApplicationController.isPreventPasswordReuse()) {
            return;
        }
        
        int historyLimit = configOptionApplicationController.getPasswordHistoryLimit();
        Map<String, Object> m = new HashMap<>();
        m.put("u", user);
        
        // Get all password history entries for this user, ordered by creation date descending
        String jpql = "select h from WebUserPasswordHistory h where h.retired=false and h.webUser=:u order by h.createdAt desc";
        List<WebUserPasswordHistory> allHistory = webUserPasswordHistoryFacade.findByJpql(jpql, m);
        
        // If we have more entries than the limit, retire the older ones
        if (allHistory.size() > historyLimit) {
            for (int i = historyLimit; i < allHistory.size(); i++) {
                WebUserPasswordHistory oldEntry = allHistory.get(i);
                oldEntry.setRetired(true);
                oldEntry.setRetiredAt(new Date());
                oldEntry.setRetirer(getSessionController().getLoggedUser());
                webUserPasswordHistoryFacade.edit(oldEntry);
            }
        }
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class WebUserControllerConverter {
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
