package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.StaffDesignation;
import com.divudi.core.entity.hr.StaffEmployeeStatus;
import com.divudi.core.entity.hr.StaffGrade;
import com.divudi.core.entity.hr.StaffPaysheetComponent;
import com.divudi.core.entity.hr.StaffStaffCategory;
import com.divudi.core.entity.hr.StaffWorkingDepartment;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffDesignationFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffEmployeeStatusFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffEmploymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffGradeFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffPaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffStaffCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffWorkingDepartmentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StaffChangeController implements Serializable {

    public StaffChangeController() {
    }

    private Staff staff;

    private Date fromDate;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private StaffEmploymentFacade staffEmploymentFacade;

    @Autowired
    @Lazy
    private StaffWorkingDepartmentFacade staffWorkingDepartmentFacade;

    @Autowired
    @Lazy
    private StaffEmployeeStatusFacade staffEmployeeStatusFacade;

    @Autowired
    @Lazy
    private StaffStaffCategoryFacade staffStaffCategoryFacade;

    @Autowired
    @Lazy
    private StaffGradeFacade staffGradeFacade;

    @Autowired
    @Lazy
    private StaffDesignationFacade staffDesignationFacade;

    @Autowired
    @Lazy
    private StaffPaysheetComponentFacade staffPaysheetComponentFacade;

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void findBasic(Date date) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findBasic — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void findBasic() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findBasic — see lower::lir's module docs");
    }

    public void update() {
        if (getFromDate() == null) {
            JsfUtil.addErrorMessage("Select Active Date");
            return;
        }
        getStaffFacade().edit(getStaff());
        updateStaffEmployment();
    }

    private void updateStaffEmployment() {
        createComponent();
        getStaffEmploymentFacade().edit(getStaff().getStaffEmployment());
    }

    private void createComponent() {
        if (!getStaff().getStaffEmployment().getStaffWorkingDepartments().isEmpty()
                && getStaff().getWorkingDepartment().getId()
                != getStaff().getStaffEmployment().getStaffWorkingDepartments().get(
                        getStaff().getStaffEmployment().getStaffWorkingDepartments().size() - 1).getDepartment().getId()) {
            ////////
            getStaff().getStaffEmployment().getStaffWorkingDepartments().get(
                    getStaff().getStaffEmployment().getStaffWorkingDepartments().size() - 1).setToDate(getFromDate());
            getStaffWorkingDepartmentFacade().edit(getStaff().getStaffEmployment().getStaffWorkingDepartments().get(
                    getStaff().getStaffEmployment().getStaffWorkingDepartments().size() - 1));
            ///////

            StaffWorkingDepartment tmp = new StaffWorkingDepartment();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(getFromDate());
            tmp.setDepartment(getStaff().getWorkingDepartment());
            tmp.setStaffEmployment(getStaff().getStaffEmployment());
            getStaff().getStaffEmployment().getStaffWorkingDepartments().add(tmp);
        }

        if (!getStaff().getStaffEmployment().getStaffEmployeeStatuss().isEmpty()
                && getStaff().getEmployeeStatus()
                != getStaff().getStaffEmployment().getStaffEmployeeStatuss().get(
                        getStaff().getStaffEmployment().getStaffEmployeeStatuss().size() - 1).getEmployeeStatus()) {

            ////////
            getStaff().getStaffEmployment().getStaffEmployeeStatuss().get(
                    getStaff().getStaffEmployment().getStaffEmployeeStatuss().size() - 1).setToDate(getFromDate());
            getStaffEmployeeStatusFacade().edit(getStaff().getStaffEmployment().getStaffEmployeeStatuss().get(
                    getStaff().getStaffEmployment().getStaffEmployeeStatuss().size() - 1));
            ///////
            StaffEmployeeStatus tmp = new StaffEmployeeStatus();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(getFromDate());
            tmp.setEmployeeStatus(getStaff().getEmployeeStatus());
            tmp.setStaffEmployment(getStaff().getStaffEmployment());
            getStaff().getStaffEmployment().getStaffEmployeeStatuss().add(tmp);
        }

        if (!getStaff().getStaffEmployment().getStaffStaffCategorys().isEmpty()
                && getStaff().getStaffCategory().getId()
                != getStaff().getStaffEmployment().getStaffStaffCategorys().get(
                        getStaff().getStaffEmployment().getStaffStaffCategorys().size() - 1).getStaffCategory().getId()) {

            ////////
            getStaff().getStaffEmployment().getStaffStaffCategorys().get(
                    getStaff().getStaffEmployment().getStaffStaffCategorys().size() - 1).setToDate(getFromDate());
            getStaffStaffCategoryFacade().edit(getStaff().getStaffEmployment().getStaffStaffCategorys().get(
                    getStaff().getStaffEmployment().getStaffStaffCategorys().size() - 1));
            ///////

            StaffStaffCategory tmp = new StaffStaffCategory();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(getFromDate());
            tmp.setStaffCategory(getStaff().getStaffCategory());
            tmp.setStaffEmployment(getStaff().getStaffEmployment());
            getStaff().getStaffEmployment().getStaffStaffCategorys().add(tmp);
        }

        if (!getStaff().getStaffEmployment().getStaffGrades().isEmpty()
                && getStaff().getGrade().getId()
                != getStaff().getStaffEmployment().getStaffGrades().get(
                        getStaff().getStaffEmployment().getStaffGrades().size() - 1).getGrade().getId()) {

            ////////
            getStaff().getStaffEmployment().getStaffGrades().get(
                    getStaff().getStaffEmployment().getStaffGrades().size() - 1).setToDate(getFromDate());
            getStaffGradeFacade().edit(getStaff().getStaffEmployment().getStaffGrades().get(
                    getStaff().getStaffEmployment().getStaffGrades().size() - 1));
            ///////

            StaffGrade tmp = new StaffGrade();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setGrade(getStaff().getGrade());
            tmp.setStaffEmployment(getStaff().getStaffEmployment());
            getStaff().getStaffEmployment().getStaffGrades().add(tmp);
        }

        if (!getStaff().getStaffEmployment().getStaffDesignations().isEmpty()
                && getStaff().getDesignation().getId()
                != getStaff().getStaffEmployment().getStaffDesignations().get(
                        getStaff().getStaffEmployment().getStaffDesignations().size() - 1).getDesignation().getId()) {

            ////////
            getStaff().getStaffEmployment().getStaffDesignations().get(
                    getStaff().getStaffEmployment().getStaffDesignations().size() - 1).setToDate(getFromDate());
            getStaffDesignationFacade().edit(getStaff().getStaffEmployment().getStaffDesignations().get(
                    getStaff().getStaffEmployment().getStaffDesignations().size() - 1));
            ///////

            StaffDesignation tmp = new StaffDesignation();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setDesignation(getStaff().getDesignation());
            tmp.setStaffEmployment(getStaff().getStaffEmployment());
            getStaff().getStaffEmployment().getStaffDesignations().add(tmp);
        }
    }

    public List<Department> getInstitutionDepatrments() {
        String sql = "Select d From Department d where d.retired=false and d.institution.id=" + getSessionController().getInstitution().getId();
        return getDepartmentFacade().findByJpql(sql);
    }

    public Staff getStaff() {
        if (staff == null) {
            staff = new Staff();
        }
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public StaffEmploymentFacade getStaffEmploymentFacade() {
        return staffEmploymentFacade;
    }

    public void setStaffEmploymentFacade(StaffEmploymentFacade staffEmploymentFacade) {
        this.staffEmploymentFacade = staffEmploymentFacade;
    }

    public StaffWorkingDepartmentFacade getStaffWorkingDepartmentFacade() {
        return staffWorkingDepartmentFacade;
    }

    public void setStaffWorkingDepartmentFacade(StaffWorkingDepartmentFacade staffWorkingDepartmentFacade) {
        this.staffWorkingDepartmentFacade = staffWorkingDepartmentFacade;
    }

    public StaffEmployeeStatusFacade getStaffEmployeeStatusFacade() {
        return staffEmployeeStatusFacade;
    }

    public void setStaffEmployeeStatusFacade(StaffEmployeeStatusFacade staffEmployeeStatusFacade) {
        this.staffEmployeeStatusFacade = staffEmployeeStatusFacade;
    }

    public StaffStaffCategoryFacade getStaffStaffCategoryFacade() {
        return staffStaffCategoryFacade;
    }

    public void setStaffStaffCategoryFacade(StaffStaffCategoryFacade staffStaffCategoryFacade) {
        this.staffStaffCategoryFacade = staffStaffCategoryFacade;
    }

    public StaffGradeFacade getStaffGradeFacade() {
        return staffGradeFacade;
    }

    public void setStaffGradeFacade(StaffGradeFacade staffGradeFacade) {
        this.staffGradeFacade = staffGradeFacade;
    }

    public StaffDesignationFacade getStaffDesignationFacade() {
        return staffDesignationFacade;
    }

    public void setStaffDesignationFacade(StaffDesignationFacade staffDesignationFacade) {
        this.staffDesignationFacade = staffDesignationFacade;
    }

    public StaffPaysheetComponentFacade getStaffPaysheetComponentFacade() {
        return staffPaysheetComponentFacade;
    }

    public void setStaffPaysheetComponentFacade(StaffPaysheetComponentFacade staffPaysheetComponentFacade) {
        this.staffPaysheetComponentFacade = staffPaysheetComponentFacade;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }
}
