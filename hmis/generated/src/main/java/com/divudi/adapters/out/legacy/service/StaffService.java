package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StaffService {

    @Autowired
    @Lazy
    StaffFacade facade;

    public void updateStaffCredit(Staff staff, double value) {
        if (staff == null || staff.getId() == null) {
            return;
        }
        if (staff.getCreditLimitQualified() >= staff.getCurrentCreditValue() + value) {
            staff.setCurrentCreditValue(staff.getCurrentCreditValue() + value);
            getFacade().edit(staff);

        } else {
            JsfUtil.addErrorMessage("Staff credit limit exceeded. The current credit value cannot exceed the credit limit qualified by the staff member.");
        }
    }

    public void updateStaffWelfare(Staff staff, double value) {
        if (staff == null || staff.getId() == null) {
            return;
        }
        staff.setAnnualWelfareUtilized(staff.getAnnualWelfareUtilized() + value);
        getFacade().edit(staff);
    }

    public StaffFacade getFacade() {
        return facade;
    }

    public void setFacade(StaffFacade facade) {
        this.facade = facade;
    }
}
