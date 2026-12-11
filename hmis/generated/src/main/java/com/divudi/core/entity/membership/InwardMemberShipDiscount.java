package com.divudi.core.entity.membership;

import jakarta.persistence.Entity;

import com.divudi.core.entity.PriceMatrix;
import java.io.Serializable;

@Entity
public class InwardMemberShipDiscount extends PriceMatrix implements Serializable {
}
