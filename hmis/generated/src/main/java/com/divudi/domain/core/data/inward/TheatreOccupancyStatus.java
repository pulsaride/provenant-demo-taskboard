package com.divudi.domain.core.data.inward;

public enum TheatreOccupancyStatus {
    SCHEDULED,
    SENT_TO_THEATRE,
    RECEIVED_IN_THEATRE,
    IN_THEATRE,
    PROCEDURE_COMPLETED,
    IN_RECOVERY,
    RETURNED_TO_WARD,
    CANCELLED,
    ;

    public int getStepNumber() {
        switch (this) {
            case SCHEDULED: return 1;
            case SENT_TO_THEATRE: return 2;
            case RECEIVED_IN_THEATRE: return 3;
            case IN_THEATRE: return 4;
            case PROCEDURE_COMPLETED: return 5;
            case IN_RECOVERY: return 6;
            case RETURNED_TO_WARD: return 7;
            default: return 0;
        }
    }

    // TODO(body: retained_name_unbound)
    public String getLabel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLabel — see lower::lir's module docs");
    }
}
