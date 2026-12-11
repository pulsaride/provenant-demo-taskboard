package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.domain.core.data.hr.FingerPrintRecordType;
import com.divudi.domain.core.data.hr.Times;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.FingerPrintRecord;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class FingerPrintRecordController implements Serializable {

    public FingerPrintRecordController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private FingerPrintRecordFacade ejbFacade;

    List<FingerPrintRecord> selectedItems;

    private FingerPrintRecord current;

    private List<FingerPrintRecord> items = null;

    String selectText = "";

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date fromDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date toDate;

    Staff staff;

    Department department;

    Institution institution;

    List<FingerPrintRecord> fingerPrintRecords;

    FingerPrintRecord fingerPrintRecord;

    private void createFingerPrintRecordTable(boolean createdDate) {
        String sql;
        Map m = new HashMap();
        sql = " select f from FingerPrintRecord f where " + " f.retired=false ";
        if (createdDate) {
            sql += " and f.createdAt between :fd and :td ";
        } else {
            sql += " and f.staffShift.shiftDate between :fd and :td ";
        }
        if (department != null) {
            sql += " and (f.staff.workingDepartment=:dep or f.roster.department=:dep) ";
            m.put("dep", department);
        }
        if (institution != null) {
            sql += " and (f.staff.workingDepartment.institution=:ins or f.roster.department.institution=:ins) ";
            m.put("ins", institution);
        }
        if (staff != null) {
            sql += " and f.staff=:staff ";
            m.put("staff", staff);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        fingerPrintRecords = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createFingerPrintRecordTableCreatedAt() {
        Date startTime = new Date();

        createFingerPrintRecordTable(true);
    }

    public void createFingerPrintRecordTableSiftDate() {
         Date startTime = new Date();

        createFingerPrintRecordTable(false);
    }

    public void viewStaffFinger(FingerPrintRecord fpr) {
        fingerPrintRecord = fpr;
    }

    public FingerPrintRecordType[] getFingerPrintRecordType() {
        return FingerPrintRecordType.values();
    }

    public Times[] getTimeses() {
        return Times.values();
    }

    public DayType[] getDayTypes() {
        return DayType.values();
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public void saveStaffFinger() {
        if (fingerPrintRecord!=null) {
            getFacade().create(fingerPrintRecord);
            JsfUtil.addSuccessMessage("Updated");
        }
    }

    public List<FingerPrintRecord> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from FingerPrintRecord c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public List<FingerPrintRecord> completeFingerPrintRecord(String qry) {
        List<FingerPrintRecord> a = null;
        if (qry != null) {
            a = getFacade().findByJpql(("select c from FingerPrintRecord c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public void prepareAdd() {
        current = new FingerPrintRecord();
    }

    public void setSelectedItems(List<FingerPrintRecord> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void save(FingerPrintRecord r) {
        if (r.getId() != null) {
            getFacade().edit(r);
        } else {
            r.setCreatedAt(new Date());
            r.setCreater(getSessionController().getLoggedUser());
            getFacade().create(r);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public FingerPrintRecordFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(FingerPrintRecordFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public FingerPrintRecord getCurrent() {
        if (current == null) {
            current = new FingerPrintRecord();
        }
        return current;
    }

    public void setCurrent(FingerPrintRecord current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private FingerPrintRecordFacade getFacade() {
        return ejbFacade;
    }

    public List<FingerPrintRecord> getItems() {
        items = getFacade().findAll("name", true);
        return items;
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

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<FingerPrintRecord> getFingerPrintRecords() {
        return fingerPrintRecords;
    }

    public void setFingerPrintRecords(List<FingerPrintRecord> fingerPrintRecords) {
        this.fingerPrintRecords = fingerPrintRecords;
    }

    public FingerPrintRecord getFingerPrintRecord() {
        if (fingerPrintRecord == null) {
            fingerPrintRecord = new FingerPrintRecord();
        }
        return fingerPrintRecord;
    }

    public void setFingerPrintRecord(FingerPrintRecord fingerPrintRecord) {
        this.fingerPrintRecord = fingerPrintRecord;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class FingerPrintRecordConverter {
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
