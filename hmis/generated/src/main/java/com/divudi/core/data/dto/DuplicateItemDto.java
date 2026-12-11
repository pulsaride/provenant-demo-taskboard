package com.divudi.core.data.dto;

import java.io.Serializable;

public class DuplicateItemDto implements Serializable {

    public DuplicateItemDto() {
    }

    public DuplicateItemDto(Long id, String name, String code, String barcode, String type) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.barcode = barcode;
        this.type = type;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private String barcode;

    private String type;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}
