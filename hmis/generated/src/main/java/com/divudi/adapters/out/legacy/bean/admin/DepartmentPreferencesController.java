package com.divudi.adapters.out.legacy.bean.admin;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.Department;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@RequestScope
public class DepartmentPreferencesController implements Serializable {

    public DepartmentPreferencesController() {
    }

    private static final long serialVersionUID = 1L;

    public static final String KEY_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT = "Pharmacy - Allow Issue to Same Department";

    private static final boolean DEFAULT_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT = false;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    private boolean allowPharmacyIssueToSameDepartment;

    @PostConstruct
    public void init() {
        loadPreferences();
    }

    public void loadPreferences() {
        Department department = getLoggedUserDepartment();
        allowPharmacyIssueToSameDepartment = configOptionApplicationController.getBooleanValueByKeyForDepartment(KEY_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT, department, DEFAULT_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT);
    }

    public String savePreferences() {
        if (!webUserController.hasPrivilege("Admin")) {
            JsfUtil.addErrorMessage("You do not have permission to change department preferences.");
            return null;
        }
        Department department = getLoggedUserDepartment();
        if (department == null) {
            JsfUtil.addErrorMessage("No department selected. Please select a department first.");
            return null;
        }
        configOptionApplicationController.setBooleanValueByKeyForDepartment(
                KEY_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT, department, allowPharmacyIssueToSameDepartment);
        JsfUtil.addSuccessMessage("Department preferences saved.");
        return null;
    }

    public String resetToDefaults() {
        if (!webUserController.hasPrivilege("Admin")) {
            JsfUtil.addErrorMessage("You do not have permission to change department preferences.");
            return null;
        }
        Department department = getLoggedUserDepartment();
        if (department == null) {
            JsfUtil.addErrorMessage("No department selected. Please select a department first.");
            return null;
        }
        allowPharmacyIssueToSameDepartment = DEFAULT_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT;
        configOptionApplicationController.setBooleanValueByKeyForDepartment(
                KEY_ALLOW_PHARMACY_ISSUE_TO_SAME_DEPARTMENT, department, allowPharmacyIssueToSameDepartment);
        JsfUtil.addSuccessMessage("Department preferences reset to defaults.");
        return null;
    }

    public Department getLoggedUserDepartment() {
        return sessionController.getDepartment();
    }

    public String getLoggedUserDepartmentName() {
        Department department = getLoggedUserDepartment();
        return department == null ? "" : department.getName();
    }

    public boolean isAllowPharmacyIssueToSameDepartment() {
        return allowPharmacyIssueToSameDepartment;
    }

    public void setAllowPharmacyIssueToSameDepartment(boolean allowPharmacyIssueToSameDepartment) {
        this.allowPharmacyIssueToSameDepartment = allowPharmacyIssueToSameDepartment;
    }
}
