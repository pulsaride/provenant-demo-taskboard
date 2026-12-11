package com.divudi.core.entity.web;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;

import com.divudi.domain.core.data.web.ComponentDataType;
import com.divudi.domain.core.data.web.ComponentMappingType;
import com.divudi.domain.core.data.web.ComponentPresentationType;
import com.divudi.domain.core.data.web.TemplateComponentType;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;

@Entity
public class DesignComponent implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String code;

    private String codeSystem;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: DesignComponent.description
    private String description;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: DesignComponent.viewHtml
    private String viewHtml;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: DesignComponent.editHtml
    private String editHtml;

    @Enumerated(value = EnumType.STRING)
    private TemplateComponentType type;

    @ManyToOne
    private DesignComponent parent;

    @ManyToOne
    private DesignComponent dataEntryForm;

    @Enumerated(value = EnumType.STRING)
    private ComponentPresentationType componentPresentationType;

    @Enumerated(value = EnumType.STRING)
    private ComponentDataType componentDataType;

    @Enumerated(value = EnumType.STRING)
    private ComponentMappingType componentMappingType;

    private boolean retired;

    private Integer orderNo;

    private boolean required;

    private String placeholder;

    @Column(name = "min_value")
    private Double minValue;

    @Column(name = "max_value")
    private Double maxValue;

    private Double stepSize;

    private Integer maxRating;

    private String onLabel;

    private String offLabel;

    private String formCssClass;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof DesignComponent)) {
            return false;
        }
        DesignComponent other = (DesignComponent) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.bean.web.DesignComponent[ id=" + id) + " ]";
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TemplateComponentType getType() {
        return type;
    }

    public void setType(TemplateComponentType type) {
        this.type = type;
    }

    public DesignComponent getParent() {
        return parent;
    }

    public void setParent(DesignComponent parent) {
        this.parent = parent;
    }

    public ComponentPresentationType getComponentPresentationType() {
        return componentPresentationType;
    }

    public void setComponentPresentationType(ComponentPresentationType componentPresentationType) {
        this.componentPresentationType = componentPresentationType;
    }

    public ComponentDataType getComponentDataType() {
        return componentDataType;
    }

    public void setComponentDataType(ComponentDataType componentDataType) {
        this.componentDataType = componentDataType;
    }

    public DesignComponent getDataEntryForm() {
        return dataEntryForm;
    }

    public void setDataEntryForm(DesignComponent dataEntryForm) {
        this.dataEntryForm = dataEntryForm;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getCodeSystem() {
        return codeSystem;
    }

    public void setCodeSystem(String codeSystem) {
        this.codeSystem = codeSystem;
    }

    public String getViewHtml() {
        return viewHtml;
    }

    public void setViewHtml(String viewHtml) {
        this.viewHtml = viewHtml;
    }

    public String getEditHtml() {
        return editHtml;
    }

    public void setEditHtml(String editHtml) {
        this.editHtml = editHtml;
    }

    public ComponentMappingType getComponentMappingType() {
        return componentMappingType;
    }

    public void setComponentMappingType(ComponentMappingType componentMappingType) {
        this.componentMappingType = componentMappingType;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public Integer getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(Integer orderNo) {
        this.orderNo = orderNo;
    }

    public boolean isRequired() {
        return required;
    }

    public void setRequired(boolean required) {
        this.required = required;
    }

    public String getPlaceholder() {
        return placeholder;
    }

    public void setPlaceholder(String placeholder) {
        this.placeholder = placeholder;
    }

    public Double getMinValue() {
        return minValue;
    }

    public void setMinValue(Double minValue) {
        this.minValue = minValue;
    }

    public Double getMaxValue() {
        return maxValue;
    }

    public void setMaxValue(Double maxValue) {
        this.maxValue = maxValue;
    }

    public Double getStepSize() {
        return stepSize;
    }

    public void setStepSize(Double stepSize) {
        this.stepSize = stepSize;
    }

    public Integer getMaxRating() {
        return maxRating;
    }

    public void setMaxRating(Integer maxRating) {
        this.maxRating = maxRating;
    }

    public String getOnLabel() {
        return onLabel;
    }

    public void setOnLabel(String onLabel) {
        this.onLabel = onLabel;
    }

    public String getOffLabel() {
        return offLabel;
    }

    public void setOffLabel(String offLabel) {
        this.offLabel = offLabel;
    }

    public String getFormCssClass() {
        return formCssClass;
    }

    public void setFormCssClass(String formCssClass) {
        this.formCssClass = formCssClass;
    }
}
