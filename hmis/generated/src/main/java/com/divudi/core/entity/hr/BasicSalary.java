package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;

import com.divudi.domain.core.data.hr.PaysheetComponentType;
import java.io.Serializable;

@Entity
public class BasicSalary extends PaysheetComponent implements Serializable {

    private static final long serialVersionUID = 1L;

    @Override
    public PaysheetComponentType getComponentType() {
        return PaysheetComponentType.BasicSalary;
    }

    @Override
    public void setComponentType(PaysheetComponentType componentType) {
        this.componentType = PaysheetComponentType.BasicSalary;
    }
}
