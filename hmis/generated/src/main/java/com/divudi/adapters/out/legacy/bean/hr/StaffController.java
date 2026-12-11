package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.hr.EmployeeStatus;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.domain.core.data.hr.SalaryPaymentFrequency;
import com.divudi.domain.core.data.hr.SalaryPaymentMethod;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.FormItemValue;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.StaffDesignation;
import com.divudi.core.entity.hr.StaffEmployeeStatus;
import com.divudi.core.entity.hr.StaffEmployment;
import com.divudi.core.entity.hr.StaffGrade;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffStaffCategory;
import com.divudi.core.entity.hr.StaffWorkingDepartment;
import com.divudi.core.entity.lab.CommonReportItem;
import com.divudi.core.entity.lab.ReportItem;
import com.divudi.adapters.out.legacy.core.facade.CommonReportItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.FormItemValueFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffEmploymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffSalaryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.divudi.adapters.out.legacy.service.PersonService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.InputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: scCircular: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: scCircularById: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class StaffController implements Serializable {

    public StaffController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private StaffEmploymentFacade staffEmploymentFacade;

    @Autowired
    @Lazy
    private StaffFacade ejbFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    StaffSalaryFacade staffSalaryFacade;

    @Autowired
    @Lazy
    private CommonReportItemFacade criFacade;

    @Autowired
    @Lazy
    FormItemValueFacade fivFacade;

    @Autowired
    @Lazy
    private PersonService personService;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Inject
    SessionController sessionController;

    @Inject
    HrReportController hrReportController;

    @Inject
    StaffSalaryController staffSalaryController;

    private List<Staff> selectedItems;

    private List<Staff> selectedList;

    private List<Staff> staff;

    private List<Staff> filteredStaff;

    private Staff selectedStaff;

    private Staff current;

    private Person currentPerson;

    private List<Staff> staffWithCode;

    private List<Staff> items = null;

    private String selectText = "";

    private Category formCategory;

    private List<CommonReportItem> formItems = null;

    private List<Staff> itemsToRemove;

    private Date tempRetireDate = null;

    private boolean removeResign = false;

    private Double eligibleWelfareLimit;

    private Map<String, Object> initialPerson;

    private String signatureUrl;

    List<FormItemValue> fivs = new ArrayList<>();

    ReportKeyWord reportKeyWord;

    Date fromDate;

    Date toDate;

    List<Staff> suggestions;

    Roster roster;

    List<Staff> staffes;

    List<Staff> selectedStaffes;

    double resetStaffBalance;
    // TODO(methods_dropped_legacy_signature: getSignatureById, getSignature, displaySignature, getScCircular, setScCircular, getScCircularById, setScCircularById, getFile, setFile)

    public Double getEligibleWelfareLimit() {
        return eligibleWelfareLimit;
    }

    public void assignEligibleWelfareLimitToSelectedStaff() {
        if (selectedItems == null || selectedItems.isEmpty()) {
            JsfUtil.addErrorMessage("No staff selected.");
            return;
        }

        int count = 0;
        for (Staff staff : selectedItems) {
            staff.setAnnualWelfareQualified(eligibleWelfareLimit);
            ejbFacade.edit(staff);
            count++;
        }

        JsfUtil.addSuccessMessage("Welfare eligibility limit assigned to " + count + " staff member(s).");
    }

    public void setEligibleWelfareLimit(Double eligibleWelfareLimit) {
        this.eligibleWelfareLimit = eligibleWelfareLimit;
    }

    public void removeSelectedItems() {
        for (Staff s : itemsToRemove) {
            s.setRetired(true);
            s.setRetireComments("Bulk Remove");
            s.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(s);
        }
        itemsToRemove = null;
        items = null;
    }

    public void saveSignatureUrl() {
        System.out.println("saveSignatureUrl");
        if ((current.getId() == null) || (current.getId() == 0)) {
            JsfUtil.addErrorMessage("Please Select Staff Member");
        }
        if ((getSignatureUrl() == null) || getSignatureUrl().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Add Signature Url");
        }
        System.out.println("getStaffController().getCurrent = " + getCurrent());
        current.setSignatureUrl(getSignatureUrl());
        ejbFacade.edit(getCurrent());
        signatureUrl = null;
        JsfUtil.addSuccessMessage("Added Signature Url");
    }

    public void removeSignatureUrl() {
        System.out.println("RemoveSignatureUrl");
        if ((current.getId() == null) || (current.getId() == 0)) {
            JsfUtil.addErrorMessage("Please Select Staff Member");
        }
        current.setSignatureUrl(null);
        ejbFacade.edit(getCurrent());
        JsfUtil.addSuccessMessage("Remove Signature Url");
    }

    public String navigateToListStaff() {
        staff = null;
        fillItems();
        return "/admin/staff/staff_list?faces-redirect=true";
    }

    public String navigateToStaffWelfareEligibilityAdjustmentList() {
        fillItems();
        return "/admin/staff/staff_welfare_eligibility_adjustment_list?faces-redirect=true";
    }

    public String navigateToManageStaff(Staff staff) {
        if (staff == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return "";
        }
        current = staff;
        if (current.getPerson() == null) {
            JsfUtil.addErrorMessage("No Person. New Person Added");
            currentPerson = new Person();
            current.setPerson(currentPerson);
        }
        initialPerson = new HashMap<>();
        personService.personToAuditMap(getInitialPerson(), current.getPerson());
        return "/admin/staff/staff?faces-redirect=true";
    }

    public String navigateToAddNewStaff() {
        current = new Staff();
        currentPerson = new Person();
        current.setPerson(currentPerson);
        return "/admin/staff/staff?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveCurrentStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveCurrentStaff — see lower::lir's module docs");
    }

    public void deleteStaff() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        current.setRetired(true);
        getFacade().edit(current);
        fillItems();
    }

    public FormItemValue formItemValue(ReportItem ri, Person p) {
        if ((ri == null) || (p == null)) {
            return null;
        }
        String jpql;
        jpql = "select v from FormItemValue v where v.person=:p and v.reportItem=:ri";
        Map m = new HashMap();
        m.put("p", p);
        m.put("ri", ri);
        FormItemValue v = fivFacade.findFirstByJpql(jpql, m);
        if (v == null) {
            v = new FormItemValue();
            v.setPerson(p);
            v.setReportItem(ri);
            fivFacade.create(v);
        }
        return v;
    }

    public Category getFormCategory() {
        return formCategory;
    }

    public void setFormCategory(Category formCategory) {
        this.formCategory = formCategory;
        listFormItems();
    }

    public void listFormItems() {
        ////System.out.println("getting form items");
        String temSql;
        ////System.out.println("formCategory = " + formCategory);
        if (formCategory != null) {
            temSql = "SELECT i FROM CommonReportItem i where i.retired=false and i.category=:cat order by i.name";
            Map m = new HashMap();
            m.put("cat", formCategory);
            formItems = criFacade.findByJpql(temSql, m);
        } else {
            formItems = new ArrayList<>();
        }

        fivs = new ArrayList<>();
        for (CommonReportItem crf : formItems) {
            if (crf.getIxItemType() == InvestigationItemType.ItemsCatetgory || crf.getIxItemType() == InvestigationItemType.Value) {
                FormItemValue fiv = formItemValue(crf, getCurrent().getPerson());
                fivs.add(fiv);
            }
        }
    }

    public List<FormItemValue> getFivs() {
        return fivs;
    }

    public void setFivs(List<FormItemValue> fivs) {
        this.fivs = fivs;
    }

    public List<CommonReportItem> getFormItems() {
        return formItems;
    }

    public void setFormItems(List<CommonReportItem> formItems) {
        this.formItems = formItems;
    }

    public List<Staff> getStaffWithCode() {
        return staffWithCode;
    }

    public void setStaffWithCode(List<Staff> staffWithCode) {
        this.staffWithCode = staffWithCode;
    }

    public void createStaffListWithOutSpecility() {
        String sql = (("select s from Staff s where " + " s.retired=false ") + " and s.speciality is null ") + " order by s.person.name ";
        staffWithCode = getEjbFacade().findByJpql(sql);
    }

    public void createStaffList() {
        String sql = ("select s from Staff s where " + " s.retired=false ") + " order by s.person.name ";
        staffWithCode = getEjbFacade().findByJpql(sql);
    }

    public void createStaffOnly() {
        String sql = "select s from Staff s where "
                + " s.retired=false "
                + " and (type(s)!=:class1"
                + " and type(s)!=:class2)"
                + " order by s.code ";
        HashMap hm = new HashMap();
        hm.put("class1", Doctor.class);
        hm.put("class2", Consultant.class);
        staffWithCode = getEjbFacade().findByJpql(sql, hm);
    }

    public void createDoctorsOnly() {
        String sql = "select s from Staff s where "
                + " s.retired=false "
                + " and (type(s)=:class1"
                + " or type(s)=:class2)"
                + " order by s.code ";
        HashMap hm = new HashMap();
        hm.put("class1", Doctor.class);
        hm.put("class2", Consultant.class);
        staffWithCode = getEjbFacade().findByJpql(sql, hm);
    }

    public void createStaffWithCode() {
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        String sql = "select p from Staff p "
                + " where p.retired=false "
                + " and type(p)!=:class"
                + " and LENGTH(p.code) > 0 "
                + " and LENGTH(p.person.name) > 0 "
                + " order by p.codeInterger ";

        //////System.out.println(sql);
        staffWithCode = getEjbFacade().findByJpql(sql, hm);
    }

    public Staff getstaffByName(String name) {
        String jpql = (("select s " + " from Staff s ") + " where s.retired=:ret ") + " and s.person.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public void save(Staff stf) {
        if (stf == null) {
            return;
        }
        if (stf.getPerson() == null) {
            return;
        }
        if (stf.getPerson().getName().trim().equals("")) {
            return;
        }
        if (stf.getEpfNo() == null) {
            return;
        }
        if (stf.getPerson().getId() == null || stf.getPerson().getId() == 0) {
            getPersonFacade().create(stf.getPerson());
        } else {
            getPersonFacade().edit(stf.getPerson());
        }
        if (stf.getId() != null && stf.getId() > 0) {
            getFacade().edit(stf);
        } else {
            stf.setCreatedAt(new Date());
            stf.setCreater(getSessionController().getLoggedUser());
            getFacade().create(stf);
        }
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public CommonReportItemFacade getCriFacade() {
        return criFacade;
    }

    public void setCriFacade(CommonReportItemFacade criFacade) {
        this.criFacade = criFacade;
    }

    public FormItemValueFacade getFivFacade() {
        return fivFacade;
    }

    public void setFivFacade(FormItemValueFacade fivFacade) {
        this.fivFacade = fivFacade;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public void createActiveStaffTable(Date ssDate) {
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        String sql = "select ss from Staff ss "
                + " where ss.retired=false "
                + " and type(ss)!=:class "
                + " and LENGTH(ss.code) > 0 "
                + " and LENGTH(ss.person.name) > 0 "
                + " and (ss.employeeStatus!=:sts or ss.employeeStatus is null)";

        sql += " and (ss.dateLeft is null or ss.dateLeft > :to ) ";
        hm.put("to", ssDate);

        hm.put("sts", EmployeeStatus.Temporary);

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " order by ss.codeInterger ";
        staffWithCode = getEjbFacade().findByJpql(sql, hm, TemporalType.DATE);
        selectedStaffes = staffWithCode;
        fetchWorkDays(staffWithCode);
    }

    public void createResignedStaffTable() {
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        String sql = "select ss from Staff ss "
                + " where ss.retired=false "
                + " and type(ss)!=:class "
                + " and LENGTH(ss.code) > 0 "
                + " and LENGTH(ss.person.name) > 0 "
                + " and (ss.employeeStatus!=:sts or ss.employeeStatus is null)"
                + " and ss.dateLeft >:fd "
                + " and ss.dateLeft < :to ";
        hm.put("to", staffSalaryController.getSalaryCycle().getSalaryToDate());
        hm.put("fd", staffSalaryController.getSalaryCycle().getSalaryFromDate());

        hm.put("sts", EmployeeStatus.Temporary);

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " order by ss.codeInterger ";
        staffWithCode = getEjbFacade().findByJpql(sql, hm, TemporalType.DATE);
        selectedStaffes = staffWithCode;
        fetchWorkDays(staffWithCode);
    }

    public void createActiveStaffOnylSalaryGeneratedTable() {
        staffWithCode = new ArrayList<>();
        hrReportController.setReportKeyWord(reportKeyWord);
        hrReportController.getReportKeyWord().setSalaryCycle(staffSalaryController.getSalaryCycle());
        staffWithCode = hrReportController.fetchOnlySalaryGeneratedStaff();
        fetchWorkDays(staffWithCode);
    }

    public void createActiveStaffOnylSalaryNotGeneratedTable(Date ssDate) {
        List<Staff> salaryGeneratedStaff;
        hrReportController.getReportKeyWord().setSalaryCycle(staffSalaryController.getSalaryCycle());
        salaryGeneratedStaff = hrReportController.fetchOnlySalaryGeneratedStaff();
        createActiveStaffTable(ssDate);
        staffWithCode.removeAll(salaryGeneratedStaff);
        fetchWorkDays(staffWithCode);
    }

    public void createActiveStaffTable() {
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        String sql = "select ss from Staff ss "
                + " where ss.retired=false "
                + " and type(ss)!=:class "
                + " and LENGTH(ss.code) > 0 "
                + " and LENGTH(ss.person.name) > 0 "
                + " and (ss.employeeStatus!=:sts or ss.employeeStatus is null)";

//        sql += " and (ss.dateLeft is null or ss.dateLeft > :to ) ";
//        hm.put("to", ssDate );
        hm.put("sts", EmployeeStatus.Temporary);

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " order by ss.codeInterger ";
        ////System.out.println(sql);
        ////System.out.println("hm = " + hm);
        staffWithCode = getEjbFacade().findByJpql(sql, hm, TemporalType.DATE);
    }

    public void fetchWorkDays(List<Staff> staffs) {
        if (staffs == null || staffs.isEmpty()) {
            return;
        }
        SalaryCycle cycle = staffSalaryController.getSalaryCycle();
        if (cycle == null) {
            JsfUtil.addErrorMessage("Please select a Salary Cycle before filling staff.");
            return;
        }
        if (cycle.getDayOffPhFromDate() == null || cycle.getDayOffPhToDate() == null) {
            JsfUtil.addErrorMessage("Salary Cycle dates are incomplete.");
            return;
        }
        if (cycle.getSalaryFromDate() == null || cycle.getSalaryToDate() == null) {
            JsfUtil.addErrorMessage("Salary From/To dates are incomplete.");
            return;
        }
        for (Staff s : staffs) {
            s.setTransWorkedDays(
                hrReportController.fetchWorkedDays(s,
                    cycle.getDayOffPhFromDate(),
                    cycle.getDayOffPhToDate()));
            s.setTransWorkedDaysSalaryFromToDate(
                hrReportController.fetchWorkedDays(s,
                    cycle.getSalaryFromDate(),
                    cycle.getSalaryToDate()));
        }
    }

    public void createTable() {
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        String sql = "select ss from Staff ss "
                + " where ss.retired=false "
                + " and type(ss)!=:class "
                + " and LENGTH(ss.code) > 0 "
                + " and LENGTH(ss.person.name) > 0 ";

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " order by ss.codeInterger ";
        //////System.out.println(sql);
        staffWithCode = getEjbFacade().findByJpql(sql, hm);
    }

    public List<Staff> completeStaffCode(String query) {
        List<Staff> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((((((((((("select p from Staff p " + " where p.retired=false ") + " and LENGTH(p.person.name) > 0 ") + " and ((p.person.name) like '%") + query.toUpperCase()) + "%' ") + " or (p.code) like '%") + query.toUpperCase()) + "%' ") + " or (p.staffCode) like '%") + query.toUpperCase()) + "%' )") + " order by p.person.name";
            suggestions = getEjbFacade().findByJpql(sql, 20);
        }
        return suggestions;
    }

    public List<Staff> completeConsultant(String query) {
        List<Staff> suggestions;
        String sql;
        HashMap hm = new HashMap();
        hm.put("class", Consultant.class);
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = "select s from Staff s "
                    + " where s.retired=false "
                    + " and type(s)=:class "
                    + " and LENGTH(s.person.name) > 0 "
                    + " and (s.person.name) like '%" + query.toUpperCase() + "%' "
                    + " order by s.person.name";

            //////System.out.println(sql);
            suggestions = getEjbFacade().findByJpql(sql, hm, 20);
        }
        return suggestions;
    }

    public List<Staff> completeStaffCodeChannelWithOutResignOrRetierd(String query) {
        List<Staff> suggestions;
        String sql;
        Map m = new HashMap();
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = (((((((((((("select p from Staff p " + " where p.retired=false ") + " and (p.dateLeft is null or p.dateLeft>:cd)") + " and LENGTH(p.person.name) > 0 ") + " and ((p.person.name) like '%") + query.toUpperCase()) + "%' ") + " or (p.code)='") + query.toUpperCase()) + "' ") + " or (p.staffCode)='") + query.toUpperCase()) + "' )") + " order by p.person.name";
            m.put("cd", new Date());
            suggestions = getEjbFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 20);
        }
        return suggestions;
    }

    public void makeNull() {
        items = null;
        selectedStaff = null;
        filteredStaff = null;
        current = null;
        selectedItems = null;
        selectedList = null;
        selectedStaff = null;
        staffWithCode = null;
    }

    public EmployeeStatus[] getEmployeeStatuses() {
        return EmployeeStatus.values();
    }

    public SalaryPaymentFrequency[] getPayingMethod() {
        return SalaryPaymentFrequency.values();
    }

    public SalaryPaymentMethod[] getSalaryPaymentMethods() {
        return SalaryPaymentMethod.values();
    }

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getCurrent().getInstitution() == null) {
            return new ArrayList<>();
        } else {
            String sql = "Select d From Department d where d.retired=false and" + " d.institution=:ins";
            HashMap hm = new HashMap();
            hm.put("ins", getCurrent().getInstitution());
            d = getDepartmentFacade().findByJpql(sql, hm);
        }
        return d;
    }

    public List<Staff> completeStaff(String query) {
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = (((("select p from Staff p where p.retired=false  and" + " ((p.person.name) like :q or  ") + " (p.staffCode) like :q or ") + " (p.code) like :q or ") + " (p.epfNo) like :q ) ") + " order by p.person.name";
            HashMap hm = new HashMap();
            hm.put("q", ("%" + query.toUpperCase()) + "%");
            suggestions = getFacade().findByJpql(sql, hm, 20);
        }
        return suggestions;
    }

    public List<Staff> getSuggestions() {
        return suggestions;
    }

    public void setSuggestions(List<Staff> suggestions) {
        this.suggestions = suggestions;
    }

    public Roster getRoster() {
        return roster;
    }

    public void setRoster(Roster roster) {
        this.roster = roster;
    }

    public List<Staff> completeRosterStaff(String query) {
        String sql;
        sql = ((((("select p from Staff p " + " where p.retired=false ") + " and p.roster=:rs ") + " and ((p.person.name) like :q ") + " or  (p.code) like :q ") + " or  (p.staffCode) like :q )") + " order by p.person.name";
        HashMap hm = new HashMap();
        hm.put("rs", roster);
        hm.put("q", ("%" + query.toUpperCase()) + "%");
        suggestions = getFacade().findByJpql(sql, hm, 20);
        return suggestions;
    }

    public List<Staff> getSpecialityStaff(Speciality speciality) {
        List<Staff> ss;
        String sql;
        HashMap hm = new HashMap();
        sql = (("select p from Staff p where  " + " p.speciality=:sp and ") + " p.retired=false ") + "order by p.person.name";
        hm.put("sp", speciality);
        ss = getFacade().findByJpql(sql, hm);
        return ss;
    }

    public List<Staff> getSpecialityStaffOptional(Speciality speciality) {
        List<Staff> ss;
        String sql;
        HashMap hm = new HashMap();
        sql = "select p from Staff p where  " + " p.retired=false ";
        if (speciality != null) {
            sql += " and p.speciality=:sp ";
            hm.put("sp", speciality);
        }
        sql += " order by p.person.name";
        ss = getFacade().findByJpql(sql, hm);
        return ss;
    }

    public List<Staff> completeStaffByNameAndSpecialityName(String query, String specialityName) {
        HashMap hm = new HashMap();
        String jpql = "select p from Staff p"
                + " where p.retired=false"
                + " and (p.person.name) like :q ";
        hm.put("q", "%" + (query == null ? "" : query.trim().toUpperCase()) + "%");
        if (specialityName != null && !specialityName.trim().isEmpty()) {
            jpql += " and p.speciality.name = :sp ";
            hm.put("sp", specialityName.trim());
        }
        jpql += " order by p.person.name";
        return getFacade().findByJpql(jpql, hm, 50);
    }

    public List<Staff> completeStaffWithoutDoctors(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }
        // Split on whitespace and require every token to match (in any order) across
        // name/code/staffCode, so a full name like "Dulmin Perera" matches reliably.
        String[] tokens = query.trim().split("\\s+");
        StringBuilder sql = new StringBuilder(
                "select p from Staff p where p.retired=false and type(p) != Doctor");
        HashMap hm = new HashMap();
        for (int i = 0; i < tokens.length; i++) {
            String paramName = "q" + i;
            sql.append(" and ((p.person.name) like :").append(paramName)
                    .append(" or (p.code) like :").append(paramName)
                    .append(" or (p.staffCode) like :").append(paramName).append(")");
            hm.put(paramName, "%" + tokens[i].toUpperCase() + "%");
        }
        sql.append(" order by p.person.name");
        return getFacade().findByJpql(sql.toString(), hm, 20);
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String saveSignature() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSignature — see lower::lir's module docs");
    }

    // getSignatureById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getSignature() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // displaySignature() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<Staff> getSelectedItems() {
        if (selectedItems == null) {
            fillSelectedItemsWithAllStaff();
        }
        return selectedItems;
    }

    public String navigateToManageStaff() {
        fillSelectedItemsWithAllStaff();
        return "/admin/staff/hr_staff_admin?faces-redirect=true";
    }

    public String navigateToManageStaffWithoutDoctors() {
        fillSelectedItemsWithNonDoctorStaff();
        return "/admin/staff/hr_staff_without_doctors_admin?faces-redirect=true";
    }

    private void fillSelectedItemsWithAllStaff() {
        String jpql;
        HashMap params = new HashMap();
        jpql = (("select c " + " from Staff c ") + " where c.retired=:ret ") + " order by c.person.name";
        params.put("ret", false);
        selectedItems = getFacade().findByJpql(jpql, params);
    }

    private void fillSelectedItemsWithNonDoctorStaff() {
        String jpql;
        HashMap params = new HashMap<>();
        jpql = ((("SELECT c " + "FROM Staff c ") + "WHERE c.retired = :ret ") + "AND TYPE(c) NOT IN (Doctor, Consultant) ") + "ORDER BY c.person.name";
        params.put("ret", false);
        selectedItems = getFacade().findByJpql(jpql, params);
    }

    public void resetWorkingHour() {
        String sql;
        HashMap hm = new HashMap();
        sql = "select c from Staff c "
                + " where c.retired=false "
                + " and type(c)!=:class"
                + " order by c.person.name";

        hm.put("class", Consultant.class);
        selectedItems = getFacade().findByJpql(sql, hm);

        for (Staff stf : selectedItems) {
            stf.setWorkingTimeForOverTimePerWeek(45);
            stf.setWorkingTimeForNoPayPerWeek(28);
            getFacade().edit(stf);
        }
    }

    public void resetLateInEarlyOutLeaveAllowed() {
        String sql;
        HashMap hm = new HashMap();
        sql = "select c from Staff c "
                + " where c.retired=false "
                + " and type(c)!=:class"
                + " order by c.person.name";

        hm.put("class", Consultant.class);
        selectedItems = getFacade().findByJpql(sql, hm);

        for (Staff stf : selectedItems) {
            stf.setAllowedEarlyOutLeave(true);
            stf.setAllowedLateInLeave(true);
            getFacade().edit(stf);
        }
    }

    public List<Staff> completeItems(String qry) {
        HashMap hm = new HashMap();
        String sql = ((("select c from Staff c " + " where c.retired=false ") + " and (c.person.name) like :q ") + " or (c.code) like :q ") + " order by c.person.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        List<Staff> s = getFacade().findByJpql(sql, hm, 20);
        return s;
    }

    // getScCircular() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setScCircular() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getScCircularById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setScCircularById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public void prepareAdd() {
        current = new Staff();
        current.setPerson(new Person());
        tempRetireDate = null;
        removeResign = false;
    }

    public void delete() {
        if (current != null) {
            if (current.getId() == null) {
                JsfUtil.addErrorMessage("Nothing To Delete");
            } else {

                current.setRetired(true);
                current.setRetiredAt(new Date());
                current.setRetirer(getSessionController().getLoggedUser());
                getFacade().edit(current);
                JsfUtil.addSuccessMessage("Deleted Successfully");
            }
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
        fillSelectedItemsWithNonDoctorStaff();
    }

    public void setSelectedItems(List<Staff> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        formItems = null;
        tempRetireDate = null;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public void saveStaff() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        if (current.getPerson() == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }

        current.getName();
        current.getPerson().getName();
        current.getPerson().getFullName();
        current.getPerson().getNameWithInitials();

        System.out.println(" current.getName() = " + current.getName());
        System.out.println(" current.getPerson().getName() = " + current.getPerson().getName());
        System.out.println("current.getPerson().getFullName() = " + current.getPerson().getFullName());
        System.out.println("current.getPerson().getNameWithInitials() = " + current.getPerson().getNameWithInitials());

        if (current.getPerson().getId() == null) {
            current.getPerson().setCreatedAt(new Date());
            current.getPerson().setCreater(getSessionController().getLoggedUser());
            getPersonFacade().createAndFlush(current.getPerson());
            JsfUtil.addSuccessMessage("New Person Created");
        } else {
            getPersonFacade().editAndFlush(current.getPerson());
            JsfUtil.addSuccessMessage("Person Updated");
        }

        if (getCurrent().getId() != null) {
            getPersonFacade().edit(current.getPerson());
            getFacade().editAndFlush(current);
            JsfUtil.addSuccessMessage("Staff Details Updated");
        } else {
            current.getPerson().setCreatedAt(new Date());
            current.getPerson().setCreater(getSessionController().getLoggedUser());
            getPersonFacade().createAndFlush(current.getPerson());

            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().createAndFlush(current);
            JsfUtil.addSuccessMessage("New Staff Created");
        }

        System.out.println(" current.getName() = " + current.getName());

        recreateModel();
        getItems();
    }

    public void updateFormItem(FormItemValue fi) {
        if (fi == null) {
            return;
        }
        fivFacade.edit(fi);
    }

    // TODO(body: retention_calls_stubbed_member:findAll)
    public void updateCodeToIntege() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateCodeToIntege — see lower::lir's module docs");
    }

    private void updateStaffEmployment() {
        if (getCurrent().getStaffEmployment() == null) {
            StaffEmployment se = new StaffEmployment();
            se.setCreatedAt(new Date());
            se.setCreater(getSessionController().getLoggedUser());
            se.setFromDate(new Date());
            se.setStaff(getCurrent());
            getStaffEmploymentFacade().create(se);
            getCurrent().setStaffEmployment(se);

            getEjbFacade().edit(getCurrent());
        }

        createComponent();

        getStaffEmploymentFacade().edit(getCurrent().getStaffEmployment());
    }

    private void createComponent() {
        if (getCurrent().getWorkingDepartment() != null && getCurrent().getStaffEmployment().getStaffWorkingDepartments().isEmpty()) {
            StaffWorkingDepartment tmp = new StaffWorkingDepartment();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setDepartment(getCurrent().getWorkingDepartment());
            tmp.setStaffEmployment(getCurrent().getStaffEmployment());
            getCurrent().getStaffEmployment().getStaffWorkingDepartments().add(tmp);
        }

        if (getCurrent().getEmployeeStatus() != null && getCurrent().getStaffEmployment().getStaffEmployeeStatuss().isEmpty()) {
            StaffEmployeeStatus tmp = new StaffEmployeeStatus();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setEmployeeStatus(getCurrent().getEmployeeStatus());
            tmp.setStaffEmployment(getCurrent().getStaffEmployment());
            getCurrent().getStaffEmployment().getStaffEmployeeStatuss().add(tmp);
        }

        if (getCurrent().getStaffCategory() != null && getCurrent().getStaffEmployment().getStaffStaffCategorys().isEmpty()) {
            StaffStaffCategory tmp = new StaffStaffCategory();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setStaffCategory(getCurrent().getStaffCategory());
            tmp.setStaffEmployment(getCurrent().getStaffEmployment());
            getCurrent().getStaffEmployment().getStaffStaffCategorys().add(tmp);
        }

        if (getCurrent().getGrade() != null && getCurrent().getStaffEmployment().getStaffGrades().isEmpty()) {
            StaffGrade tmp = new StaffGrade();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setGrade(getCurrent().getGrade());
            tmp.setStaffEmployment(getCurrent().getStaffEmployment());
            getCurrent().getStaffEmployment().getStaffGrades().add(tmp);
        }

        if (getCurrent().getDesignation() != null && getCurrent().getStaffEmployment().getStaffDesignations().isEmpty()) {
            StaffDesignation tmp = new StaffDesignation();
            tmp.setCreatedAt(new Date());
            tmp.setCreater(getSessionController().getLoggedUser());
            tmp.setFromDate(new Date());
            tmp.setDesignation(getCurrent().getDesignation());
            tmp.setStaffEmployment(getCurrent().getStaffEmployment());
            getCurrent().getStaffEmployment().getStaffDesignations().add(tmp);
        }
    }

    public void listenerWithNotice() {
        if (getCurrent().isWithOutNotice()) {
            getCurrent().setDateWithOutNotice(null);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public StaffFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(StaffFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Staff getCurrent() {
        if (current == null) {
            Person p = new Person();
            current = new Staff();
            current.setPerson(p);
        }
        return current;
    }

    // TODO(body: retention_calls_stubbed_member:getSignature)
    public void setCurrent(Staff current) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setCurrent — see lower::lir's module docs");
    }

    public void changeStaff() {
        formItems = null;
        tempRetireDate = null;
        removeResign = false;
        listFormItems();
        
        initialPerson = new HashMap<>();
        if (current.getPerson() != null) {
            personService.personToAuditMap(initialPerson, current.getPerson());
        }
    }

    public void changeStaffWithoutDoctor() {
        initialPerson = new HashMap<>();
        if (current.getPerson() != null) {
            personService.personToAuditMap(initialPerson, current.getPerson());
        }
    }

    private StaffFacade getFacade() {
        return ejbFacade;
    }

    public double getResetStaffBalance() {
        return resetStaffBalance;
    }

    public void setResetStaffBalance(double resetStaffBalance) {
        this.resetStaffBalance = resetStaffBalance;
    }

    public List<Staff> getSelectedStaffes() {
        return selectedStaffes;
    }

    public void setSelectedStaffes(List<Staff> selectedStaffes) {
        this.selectedStaffes = selectedStaffes;
    }

    public List<Staff> getStaffes() {
        return staffes;
    }

    public void setStaffes(List<Staff> staffes) {
        this.staffes = staffes;
    }

    public String navigateToAdminStaffViewSignature() {
        fillStaffes();
        return "/admin/staff/admin_staff_view_signature?faces-redirect=true";
    }

    public String admin_edit_staff_balance() {
        fillStaffes();
        return "/admin_edit_staff_balance?faces-redirect=true";
    }

    public void resetStaffBalance() {
        for (Staff s : selectedStaffes) {
            s.setAnnualWelfareUtilized(resetStaffBalance);
            getFacade().edit(s);
//            getFacade().flush();
        }
        JsfUtil.addSuccessMessage("Balances Updated");
    }

    public void fillStaffes() {
        String temSql;
        temSql = "SELECT i FROM Staff i where i.retired=false and i.person is not null and i.person.name is not null order by i.person.name";
        staffes = getFacade().findByJpql(temSql);
    }

    public List<Staff> getItemsToRemove() {
        return itemsToRemove;
    }

    public void setItemsToRemove(List<Staff> itemsToRemove) {
        this.itemsToRemove = itemsToRemove;
    }

    public List<Staff> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM Staff i where i.retired=false and i.person is not null and i.person.name is not null order by i.person.name";
            items = getFacade().findByJpql(temSql);
        }
        return items;
    }

    public void fillItems() {
        String temSql;
        temSql = "SELECT i FROM Staff i where i.retired=false and i.person is not null and i.person.name is not null order by i.person.name";
        items = getFacade().findByJpql(temSql);
    }

    public Staff findStaffByName(String name) {
        if (name == null) {
            return null;
        }
        name = name.trim();
        String jpql = (("select c " + " from Staff c ") + " where c.retired<>:ret ") + " and c.person.name=:name";
        Map m = new HashMap();
        m.put("ret", true);
        m.put("name", name);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public Staff findStaffById(Long id) {
        if (id == null) {
            return null;
        }
        String jpql = (("select c " + " from Staff c ") + " where c.retired<>:ret ") + " and c.id=:id";
        Map m = new HashMap();
        m.put("ret", true);
        m.put("id", id);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Staff> getFilteredStaff() {
        return filteredStaff;
    }

    public void setFilteredStaff(List<Staff> filteredStaff) {
        this.filteredStaff = filteredStaff;
    }

    public Staff getSelectedStaff() {
        return selectedStaff;
    }

    public void setSelectedStaff(Staff selectedStaff) {
        this.selectedStaff = selectedStaff;
    }

    public StaffEmploymentFacade getStaffEmploymentFacade() {
        return staffEmploymentFacade;
    }

    public void setStaffEmploymentFacade(StaffEmploymentFacade staffEmploymentFacade) {
        this.staffEmploymentFacade = staffEmploymentFacade;
    }

    public List<Staff> getSelectedList() {
        return selectedList;
    }

    public void setSelectedList(List<Staff> selectedList) {
        this.selectedList = selectedList;
    }

    public Date getTempRetireDate() {
        return tempRetireDate;
    }

    public void setTempRetireDate(Date tempRetireDate) {
        this.tempRetireDate = tempRetireDate;
    }

    private boolean checkDateBetwenSalaryCycle(Date tempReDate) {
        String sql;
        Map m = new HashMap();

        sql = "select c from StaffSalary c "
                + " where c.retired=false "
                + " and c.salaryCycle.retired=false "
                + " and c.staff=:s "
                + " and c.salaryCycle.salaryFromDate<=:d "
                + " and c.salaryCycle.salaryToDate>=:d ";

        m.put("d", tempReDate);
        m.put("s", getCurrent());

        List<StaffSalary> cycles = staffSalaryFacade.findByJpql(sql, m, TemporalType.DATE);

        return !cycles.isEmpty();
    }

    public boolean isRemoveResign() {
        return removeResign;
    }

    public void setRemoveResign(boolean removeResign) {
        this.removeResign = removeResign;
    }

    public List<Staff> getStaff() {
        if (staff == null) {
            String sql = ("select p from Staff p " + " where p.retired=false ") + " order by p.person.name";
            staff = getEjbFacade().findByJpql(sql);
        }
        return staff;
    }

    public void setStaff(List<Staff> staff) {
        this.staff = staff;
    }

    public Person getCurrentPerson() {
        return currentPerson;
    }

    public void setCurrentPerson(Person currentPerson) {
        this.currentPerson = currentPerson;
    }

    public String getSignatureUrl() {
        return signatureUrl;
    }

    public void setSignatureUrl(String signatureUrl) {
        this.signatureUrl = signatureUrl;
    }

    public Map<String, Object> getInitialPerson() {
        return initialPerson;
    }

    public void setInitialPerson(Map<String, Object> initialPerson) {
        this.initialPerson = initialPerson;
    }

    public String navigateToManageStaffIndex() {
        return "/admin/staff/admin_manage_staff_index.xhtml?faces-redirect=true";
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StaffControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
