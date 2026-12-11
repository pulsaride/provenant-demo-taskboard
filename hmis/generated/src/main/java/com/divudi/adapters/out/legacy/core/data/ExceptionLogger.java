package com.divudi.adapters.out.legacy.core.data;

import jakarta.inject.Named;
import java.io.Serializable;

@Named
public class ExceptionLogger implements Serializable {

    public void log(Throwable t) {
        if (t != null) {
        } else {
        }
    }

    public void log(String message, Throwable t) {
        if (t != null) {
        } else {
        }
    }
}
