package com.divudi.adapters.out.legacy.service.inward;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.inward.TimedItemDurationUnit;
import com.divudi.core.entity.inward.TimedItemFee;
import java.io.Serializable;
import java.util.List;
import com.divudi.domain.service.inward.TimedItemFeeRuleException;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class TimedItemFeeRules implements Serializable {

    public int nextSlotOrder(List<TimedItemFee> existingFees) {
        int max = 0;
        if (existingFees != null) {
            for (TimedItemFee f : existingFees) {
                if (f.getSortOrder() > max) {
                    max = f.getSortOrder();
                }
            }
        }
        return max + 1;
    }

    public void validateSlotOrder(int sortOrder, List<TimedItemFee> existingFees, Long editingFeeId) throws TimedItemFeeRuleException {
        if (sortOrder < 1) {
            throw new TimedItemFeeRuleException("Slot Order must be 1 or greater.");
        }
        if (existingFees == null) {
            return;
        }
        for (TimedItemFee f : existingFees) {
            if (f.isRetired()) {
                continue;
            }
            if (editingFeeId != null && f.getId() != null && editingFeeId.equals(f.getId())) {
                continue;
            }
            if (f.getSortOrder() == sortOrder) {
                throw new TimedItemFeeRuleException("Slot Order must be unique per service.");
            }
        }
    }

    public void validateDuration(TimedItemDurationUnit unit, double durationHours) throws TimedItemFeeRuleException {
        TimedItemDurationUnit effective = unit == null ? TimedItemDurationUnit.HOUR : unit;
        if (effective == TimedItemDurationUnit.ONE_TIME) {
            return;
        }
        if (durationHours <= 0) {
            throw new TimedItemFeeRuleException(
                    "Duration must be greater than 0 for a " + effective.getLabel() + " fee.");
        }
    }

    public int applyToFee(TimedItemFee fee, List<TimedItemFee> existingFees) throws TimedItemFeeRuleException {
        validateDuration(fee.getDurationUnit(), fee.getDurationHours());
        int sortOrder = fee.getSortOrder() == 0 ? nextSlotOrder(existingFees) : fee.getSortOrder();
        validateSlotOrder(sortOrder, existingFees, fee.getId());
        return sortOrder;
    }
}
