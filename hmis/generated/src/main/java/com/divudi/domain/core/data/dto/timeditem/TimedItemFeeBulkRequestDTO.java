package com.divudi.domain.core.data.dto.timeditem;

import java.util.List;

public class TimedItemFeeBulkRequestDTO {

    public TimedItemFeeBulkRequestDTO() {
    }

    private List<TimedItemFeeUpsertDTO> fees;

    public boolean isValid() {
        return fees != null;
    }

    public List<TimedItemFeeUpsertDTO> getFees() {
        return fees;
    }

    public void setFees(List<TimedItemFeeUpsertDTO> fees) {
        this.fees = fees;
    }
}
