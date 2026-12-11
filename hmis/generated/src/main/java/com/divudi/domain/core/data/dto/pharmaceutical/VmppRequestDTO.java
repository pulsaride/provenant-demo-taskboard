package com.divudi.domain.core.data.dto.pharmaceutical;

import java.io.Serializable;

public class VmppRequestDTO extends PharmaceuticalItemBaseRequestDTO implements Serializable {

    public VmppRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private Long vmpId;

    private Double dblValue;

    private Long packUnitId;

    public Long getVmpId() {
        return vmpId;
    }

    public void setVmpId(Long vmpId) {
        this.vmpId = vmpId;
    }

    public Double getDblValue() {
        return dblValue;
    }

    public void setDblValue(Double dblValue) {
        this.dblValue = dblValue;
    }

    public Long getPackUnitId() {
        return packUnitId;
    }

    public void setPackUnitId(Long packUnitId) {
        this.packUnitId = packUnitId;
    }
}
