package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;

import com.divudi.core.entity.PatientEncounter;
import java.io.Serializable;

@Entity
public class Admission extends PatientEncounter implements Serializable {
}
