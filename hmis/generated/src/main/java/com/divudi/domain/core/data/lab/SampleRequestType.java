package com.divudi.domain.core.data.lab;

public enum SampleRequestType {
    A,
    D,
    ;

    public String getLabel() {
        if (this == A) {
            return "Accept";
        } else {
            return "Delete";
        }
    }
}
