package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;

import com.divudi.core.entity.PatientEncounter;
import java.io.Serializable;

@Entity
public class LabVisit extends PatientEncounter implements Serializable {
}
