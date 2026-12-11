package com.divudi.core.entity;

import jakarta.persistence.Entity;

import java.io.Serializable;

@Entity
public class CashierItem extends Item implements Serializable {

    static final long serialVersionUID = 1L;
}
