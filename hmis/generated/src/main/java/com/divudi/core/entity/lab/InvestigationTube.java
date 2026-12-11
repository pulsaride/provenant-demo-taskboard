package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;

import com.divudi.core.entity.Category;
import java.io.Serializable;

@Entity
public class InvestigationTube extends Category implements Serializable {

    private static final long serialVersionUID = 1L;
}
