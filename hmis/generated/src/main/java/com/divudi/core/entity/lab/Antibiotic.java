package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.Inheritance;

import com.divudi.core.entity.pharmacy.Vtm;
import java.io.Serializable;

@Entity
@Inheritance
public class Antibiotic extends Vtm implements Serializable {
}
