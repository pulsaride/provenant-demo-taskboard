package com.divudi.domain.core.data.dto.pharmaceutical;

import java.io.Serializable;

public class VtmRequestDTO extends PharmaceuticalItemBaseRequestDTO implements Serializable {

    public VtmRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private String instructions;

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }
}
