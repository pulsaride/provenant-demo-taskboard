package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;

import com.divudi.core.entity.Fee;
import java.io.Serializable;

@Entity
public class InwardFee extends Fee implements Serializable {

    private static final long serialVersionUID = 1L;
}
