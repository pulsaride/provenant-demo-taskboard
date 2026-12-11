package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Staff;
import jakarta.inject.Named;
import java.io.Serializable;

@Named(value = "transferController")
@SessionScope
public class TransferController implements Serializable {

    public TransferController() {
    }

    Patient patient;

    Staff staff;

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }
}
