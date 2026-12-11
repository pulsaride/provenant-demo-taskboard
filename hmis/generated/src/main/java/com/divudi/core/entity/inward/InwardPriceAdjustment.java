package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;

import com.divudi.core.entity.PriceMatrix;
import java.io.Serializable;

@Entity
public class InwardPriceAdjustment extends PriceMatrix implements Serializable {

    private static final long serialVersionUID = 1L;
}
