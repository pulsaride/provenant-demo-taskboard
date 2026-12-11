package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.ShiftAmendment;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.ShiftAmendmentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class ShiftAmendmentController implements Serializable {

    public ShiftAmendmentController() {
    }

    private ShiftAmendment shiftAmendment1;

    private ShiftAmendment shiftAmendment2;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Autowired
    @Lazy
    ShiftAmendmentFacade shiftAmendmentFacade;

    @Inject
    SessionController sessionController;

    private boolean checkShiftExist(Date date, Shift shift) {
        String sql = (("Select s from StaffShift s " + " where s.retired=false ") + " and s.shift=:sh ") + " and s.shiftDate=:dt ";
        HashMap hm = new HashMap();
        hm.put("dt", date);
        hm.put("sh", shift);
        StaffShift staffShift = staffShiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return staffShift != null;
    }

    private boolean checkShiftExist(Date date, Shift shift, Staff staff) {
        String sql = ((("Select s from StaffShift s " + " where s.retired=false ") + " and s.shift=:sh ") + " and s.staff=:stf ") + " and s.shiftDate=:dt ";
        HashMap hm = new HashMap();
        hm.put("dt", date);
        hm.put("sh", shift);
        hm.put("stf", staff);
        StaffShift staffShift = staffShiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return staffShift != null;
    }

    public void change() {
        if (shiftAmendment2 == null) {
            if (getShiftAmendment1().getFromDate() == null || getShiftAmendment1().getFromShift() == null) {
                JsfUtil.addErrorMessage("Check FromShift");
                return;
            }

            if (getShiftAmendment1().getToDate() == null || getShiftAmendment1().getToShift() == null) {
                JsfUtil.addErrorMessage("Check To Shift");
                return;
            }

            if (!checkShiftExist(getShiftAmendment1().getFromDate(), getShiftAmendment1().getFromShift(), getShiftAmendment1().getStaff())) {
                JsfUtil.addErrorMessage("There is No Shift Defined");
                return;
            }

            if (checkShiftExist(getShiftAmendment1().getToDate(), getShiftAmendment1().getToShift())) {
                JsfUtil.addErrorMessage("There is Already Staff Shift There");
                return;
            }

            getShiftAmendment1().setCreater(sessionController.getLoggedUser());
            getShiftAmendment1().setCreatedAt(new Date());
            shiftAmendmentFacade.create(getShiftAmendment1());

            StaffShift staffShift = new StaffShift();
            staffShift.setCreatedAt(new Date());
            staffShift.setCreater(sessionController.getLoggedUser());
            staffShift.setStaff(shiftAmendment1.getStaff());
            staffShift.setShiftDate(shiftAmendment1.getToDate());
            staffShift.setShift(shiftAmendment1.getToShift());

            staffShiftFacade.create(staffShift);
        }
    }

    public ShiftAmendment getShiftAmendment1() {
        if (shiftAmendment1 == null) {
            shiftAmendment1 = new ShiftAmendment();
        }
        return shiftAmendment1;
    }

    public void setShiftAmendment1(ShiftAmendment shiftAmendment1) {
        this.shiftAmendment1 = shiftAmendment1;
    }

    public ShiftAmendment getShiftAmendment2() {
        if (shiftAmendment2 == null) {
            shiftAmendment2 = new ShiftAmendment();
        }
        return shiftAmendment2;
    }

    public void setShiftAmendment2(ShiftAmendment shiftAmendment2) {
        this.shiftAmendment2 = shiftAmendment2;
    }
}
