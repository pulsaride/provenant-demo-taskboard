package com.divudi.adapters.out.legacy.core.data.inward;

import com.divudi.core.entity.inward.Reservation;

// TODO(legacy_superclass_dropped: DefaultScheduleEvent)
public class InwardReservationEvent {

    private Reservation reservation;

    public Reservation getReservation() {
        return reservation;
    }

    public void setReservation(Reservation reservation) {
        this.reservation = reservation;
    }
}
