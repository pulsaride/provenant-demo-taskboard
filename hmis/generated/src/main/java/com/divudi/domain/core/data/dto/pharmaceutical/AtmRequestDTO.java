package com.divudi.domain.core.data.dto.pharmaceutical;

import java.io.Serializable;

public class AtmRequestDTO extends PharmaceuticalItemBaseRequestDTO implements Serializable {

    public AtmRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private Long vtmId;

    public Long getVtmId() {
        return vtmId;
    }

    public void setVtmId(Long vtmId) {
        this.vtmId = vtmId;
    }
}
