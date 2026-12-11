package com.divudi.core.entity;

import jakarta.persistence.Entity;

import java.io.Serializable;

@Entity
public class InventoryCategory extends Category implements Serializable {

    private static final long serialVersionUID = 1L;
}
