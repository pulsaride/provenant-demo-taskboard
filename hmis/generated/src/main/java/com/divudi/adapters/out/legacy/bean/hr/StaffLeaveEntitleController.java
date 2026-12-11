package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.StaffLeaveEntitle;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveEntitleFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StaffLeaveEntitleController implements Serializable {

    public StaffLeaveEntitleController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private StaffLeaveEntitleFacade ejbFacade;

    List<StaffLeaveEntitle> selectedItems;

    List<StaffLeaveEntitle> selectedAllItems;

    private StaffLeaveEntitle current;

    private List<StaffLeaveEntitle> items = null;

    String selectText = "";

    @Inject
    StaffLeaveApplicationFormController leaveApplicationFormController;

    double leaveEntitle;

    double leaved;

    Staff staff;

    LeaveType leaveType;

    Date date;

    Date fromDate;

    Date toDate;

    public List<StaffLeaveEntitle> getSelectedItems() {
        return selectedItems;
    }

    public List<StaffLeaveEntitle> completeStaffLeaveEntitle(String qry) {
        List<StaffLeaveEntitle> a = null;
        if (qry != null) {
            a = getFacade().findByJpql(("select c from StaffLeaveEntitle c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public void prepareAdd() {
        current = new StaffLeaveEntitle();
    }

    public void setSelectedItems(List<StaffLeaveEntitle> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        current = null;
    }

    public void saveSelected() {
        if (getCurrent().getFromDate() == null) {
            JsfUtil.addErrorMessage("Please Select From Date");
            return;
        }

        if (getCurrent().getToDate() == null) {
            JsfUtil.addErrorMessage("Please Select To Date");
            return;
        }

//        current.setFromDate(fromDate);
//        current.setToDate(toDate);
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
//        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public StaffLeaveEntitleFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(StaffLeaveEntitleFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public StaffLeaveEntitle getCurrent() {
        if (current == null) {
            current = new StaffLeaveEntitle();
        }
        return current;
    }

    public void setCurrent(StaffLeaveEntitle current) {
        this.current = current;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public StaffLeaveApplicationFormController getLeaveApplicationFormController() {
        return leaveApplicationFormController;
    }

    public void setLeaveApplicationFormController(StaffLeaveApplicationFormController leaveApplicationFormController) {
        this.leaveApplicationFormController = leaveApplicationFormController;
    }

    public double getLeaveEntitle() {
        return leaveEntitle;
    }

    public void setLeaveEntitle(double leaveEntitle) {
        this.leaveEntitle = leaveEntitle;
    }

    public double getLeaved() {
        return leaved;
    }

    public void setLeaved(double leaved) {
        this.leaved = leaved;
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

    private StaffLeaveEntitleFacade getFacade() {
        return ejbFacade;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public void setLeaveType(LeaveType leaveType) {
        this.leaveType = leaveType;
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

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void completeStaffDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeStaffDetail — see lower::lir's module docs");
    }

    public void createItems() {
        HashMap hm = new HashMap();
        String sql = "select c from StaffLeaveEntitle c " + " where c.retired=false ";
        if (staff != null) {
            sql += " and c.staff= :stf ";
            hm.put("stf", staff);
        }
        if (leaveType != null) {
            sql += " and c.leaveType= :ltp ";
            hm.put("ltp", leaveType);
        }
        sql += "  order by c.staff.code";
        selectedItems = getFacade().findByJpql(sql, hm);
    }

    public void resetDate() {
        if (selectedItems == null) {
            return;
        }
        if (fromDate == null) {
            return;
        }

        if (toDate == null) {
            return;
        }

        for (StaffLeaveEntitle s : selectedItems) {
            s.setFromDate(CommonFunctions.getFirstDayOfYear(fromDate));
            s.setToDate(CommonFunctions.getLastDayOfYear(toDate));
            ejbFacade.edit(s);
        }
    }

    public void createAllItems() {
        HashMap hm = new HashMap();
        String sql = ("select c from StaffLeaveEntitle c " + " where c.retired=false ") + " order by c.staff.codeInterger ";
        selectedAllItems = getFacade().findByJpql(sql, hm);
    }

    public List<StaffLeaveEntitle> getItems() {
        return items;
    }

    public List<StaffLeaveEntitle> getSelectedAllItems() {
        return selectedAllItems;
    }

    public void setSelectedAllItems(List<StaffLeaveEntitle> selectedAllItems) {
        this.selectedAllItems = selectedAllItems;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StaffLeaveEntitleConverter {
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
