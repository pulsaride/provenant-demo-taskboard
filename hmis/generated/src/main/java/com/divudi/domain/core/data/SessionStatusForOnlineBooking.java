package com.divudi.domain.core.data;

public enum SessionStatusForOnlineBooking {
    Available("Available for online bookings"),
    Started("Session is already started"),
    Ended("Session is ended"),
    Hold("Hold for online bookings"),
    Full("Session is alredy full"),
    Cancelled("Session is cancelled"),
    Holiday("Doctor is in Holiday"),
    ;

    private SessionStatusForOnlineBooking(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
