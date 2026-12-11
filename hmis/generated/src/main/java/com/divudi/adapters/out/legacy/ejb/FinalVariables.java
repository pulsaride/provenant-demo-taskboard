package com.divudi.adapters.out.legacy.ejb;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.adapters.out.legacy.bean.channel.ChannelScheduleController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.ApplicationInstitution;
import com.divudi.core.entity.ServiceSession;
import jakarta.inject.Inject;
import java.util.List;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class FinalVariables {

    @Inject
    ChannelScheduleController sheduleController;

    @Inject
    SessionController sessionController;

    public double getWorkingDaysPerMonth() {
        return 26;
    }

    public double getMinimumWorkingHourPerWeek() {
        return 28;
    }

    public Integer getSessionSessionDayCounter() {
        int maxRowNumber = 0;
        maxRowNumber = getSheduleController().getCurrent().getMaxTableRows();
        if (maxRowNumber == 0) {
            return 14;
        }
        return maxRowNumber;
    }

    public Integer getSessionSessionDayCounter(List<ServiceSession> inputSessions) {
        int maxRowNumber = 0;
        ////// // System.out.println("maxRowNumber = " + maxRowNumber);
        for (ServiceSession ss : inputSessions) {
            maxRowNumber = ss.getMaxTableRows();
            ////// // System.out.println("maxRowNumber = " + maxRowNumber);
            if (maxRowNumber == 0) {
                return 14;
            }
            return maxRowNumber;
        }

        return maxRowNumber;
    }

    public Integer getSessionSessionDayCounterLargest(List<ServiceSession> inputSessions) {
        int maxRowNumber = 0;
        for (ServiceSession ss : inputSessions) {
            if (maxRowNumber < ss.getMaxTableRows()) {
                maxRowNumber = ss.getMaxTableRows();
            }
        }
        if (maxRowNumber == 0) {
            maxRowNumber = 28;
        }
        return maxRowNumber;
    }

    public double getCahnnelingDurationMinute() {
        return 10.0;
    }

    public double getOtTime() {
        return 45;
    }

    public double getOverTimeMultiply() {
        return 1.5;
    }

    public double getHoliDayAllowanceMultiply() {
        return 1.5;
    }

    public double getDayOffAllowanceMultiply() {
        return 1.5;
    }

    public double getVATPercentage() {
        if (sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Ruhuna) {
            return 0.15;
        } else {
            if ((sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Cooperative) || (sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Arogya)) {
                return 0.15;
            } else {
                return 0;
            }
        }
    }

    public double getVATPercentageWithAmount() {
        if (sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Ruhuna) {
            return 1;
        } else {
            if ((sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Cooperative) || (sessionController.getApplicationPreference().getApplicationInstitution() == ApplicationInstitution.Arogya)) {
                return 1;
            } else {
                return 1;
            }
        }
    }

    public ChannelScheduleController getSheduleController() {
        return sheduleController;
    }

    public void setSheduleController(ChannelScheduleController sheduleController) {
        this.sheduleController = sheduleController;
    }
}
