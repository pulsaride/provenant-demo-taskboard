package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.PaysheetComponent;
import com.divudi.core.entity.hr.StaffPaysheetComponent;
import com.divudi.adapters.out.legacy.core.facade.PaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffPaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StaffPaySheetComponentController implements Serializable {

    public StaffPaySheetComponentController() {
    }

    private StaffPaysheetComponent current;

    private StaffPaysheetComponent removingEntry;

    private List<StaffPaysheetComponent> filteredStaff;

    private List<StaffPaysheetComponent> items;

    @Autowired
    @Lazy
    private StaffPaysheetComponentFacade staffPaysheetComponentFacade;

    @Autowired
    @Lazy
    private PaysheetComponentFacade paysheetComponentFacade;

    @Inject
    private SessionController sessionController;

    Date fromDate;

    Date toDate;

    ReportKeyWord reportKeyWord;

    PaysheetComponent paysheetComponent;
    // TODO(methods_dropped_legacy_signature: onEdit)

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

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    public void remove() {
        getRemovingEntry().setRetired(true);
        getRemovingEntry().setRetiredAt(new Date());
        getRemovingEntry().setRetirer(getSessionController().getLoggedUser());
        getStaffPaysheetComponentFacade().edit(getRemovingEntry());
    }

    // TODO(body: retention_calls_stubbed_member:errorCheck)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    public void makeNull() {
        current = null;
        items = null;
        filteredStaff = null;
        reportKeyWord = null;
    }

    public PaysheetComponent getPaysheetComponent() {
        return paysheetComponent;
    }

    public void setPaysheetComponent(PaysheetComponent paysheetComponent) {
        this.paysheetComponent = paysheetComponent;
    }

    public void createTable() {
        if (getPaysheetComponent() == null) {
            JsfUtil.addErrorMessage("Set Pay Sheet Component");
        }
        HashMap hm = new HashMap();
        String sql = ("Select ss from " + " StaffPaysheetComponent ss") + " where ss.retired=false ";
        if (getFromDate() != null) {
            sql += " and ((ss.fromDate <=:fd " + " and ss.toDate >=:fd) or ss.fromDate >=:fd) ";
            hm.put("fd", getFromDate());
        }
        if (getPaysheetComponent() != null) {
            sql += " and ss.paysheetComponent=:pt ";
            hm.put("pt", getPaysheetComponent());
        }
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger";
        items = getStaffPaysheetComponentFacade().findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffPaysheetComponent> getItems() {
        if (items == null) {
        }
        return items;
    }

    public void makeItemNull() {
        items = null;
        current = null;
    }

    public List<PaysheetComponent> getCompnent() {
        String sql = "Select pc From PaysheetComponent pc "
                + " where pc.retired=false "
                + " and pc.componentType not in :tp1"
                + " and pc.componentType not in :tp2";
        HashMap hm = new HashMap();
        hm.put("tp1", PaysheetComponentType.addition.getSystemDefinedComponents());
        hm.put("tp2", Arrays.asList(new PaysheetComponentType[]{PaysheetComponentType.LoanInstallemant, PaysheetComponentType.LoanNetSalary, PaysheetComponentType.Advance_Payment_Deduction}));
        return getPaysheetComponentFacade().findByJpql(sql, hm);
    }

    public StaffPaysheetComponent getCurrent() {
        if (current == null) {
            current = new StaffPaysheetComponent();
        }
        return current;
    }

    public StaffPaysheetComponent getCurrent(Staff s, Date fd, Date td) {
        if (current == null) {
            current = new StaffPaysheetComponent();
            current.setStaff(s);
            current.setFromDate(fd);
            current.setToDate(td);
        }
        return current;
    }

    public void setCurrent(StaffPaysheetComponent current) {
        items = null;
        this.current = current;
    }

    public StaffPaysheetComponentFacade getStaffPaysheetComponentFacade() {
        return staffPaysheetComponentFacade;
    }

    public void setStaffPaysheetComponentFacade(StaffPaysheetComponentFacade staffPaysheetComponentFacade) {
        this.staffPaysheetComponentFacade = staffPaysheetComponentFacade;
    }

    public PaysheetComponentFacade getPaysheetComponentFacade() {
        return paysheetComponentFacade;
    }

    public void setPaysheetComponentFacade(PaysheetComponentFacade paysheetComponentFacade) {
        this.paysheetComponentFacade = paysheetComponentFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public List<StaffPaysheetComponent> getFilteredStaff() {
        return filteredStaff;
    }

    public void setFilteredStaff(List<StaffPaysheetComponent> filteredStaff) {
        this.filteredStaff = filteredStaff;
    }

    public StaffPaysheetComponent getRemovingEntry() {
        return removingEntry;
    }

    public void setRemovingEntry(StaffPaysheetComponent removingEntry) {
        this.removingEntry = removingEntry;
    }
}
