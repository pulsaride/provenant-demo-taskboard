package com.divudi.domain.core.data.dto.batch;

import java.io.Serializable;

public class AmpResponseDTO implements Serializable {

    public AmpResponseDTO() {
    }

    public AmpResponseDTO(Long id, String name, String code, String genericName, String categoryName) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.genericName = genericName;
        this.categoryName = categoryName;
        this.created = false;
    }

    public AmpResponseDTO(Long id, String name, String code, String genericName, String categoryName, Boolean created) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.genericName = genericName;
        this.categoryName = categoryName;
        this.created = created;
    }

    private Long id;

    private String name;

    private String code;

    private String genericName;

    private String categoryName;

    private Boolean created;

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

    public String getGenericName() {
        return genericName;
    }

    public void setGenericName(String genericName) {
        this.genericName = genericName;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public Boolean getCreated() {
        return created;
    }

    public void setCreated(Boolean created) {
        this.created = created;
    }

    @Override
    public String toString() {
        return "AmpResponseDTO{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", code='" + code + '\'' +
                ", genericName='" + genericName + '\'' +
                ", categoryName='" + categoryName + '\'' +
                ", created=" + created +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if ((o == null) || (getClass() != o.getClass())) {
            return false;
        }
        AmpResponseDTO that = (AmpResponseDTO) (o);
        return (id != null) && id.equals(that.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
