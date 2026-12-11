package com.divudi.core.entity.pharmacy;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import jakarta.persistence.Index;
import java.io.Serializable;

@Entity
// TODO(subclass_table_dropped: com.divudi.core.entity.pharmacy.Vtm: (implicit))
public class Vtm extends PharmaceuticalItem implements Serializable {
}
