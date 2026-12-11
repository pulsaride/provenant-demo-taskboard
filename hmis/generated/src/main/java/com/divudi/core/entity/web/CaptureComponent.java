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
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.domain.core.data.web.ComponentDataType;
import com.divudi.domain.core.data.web.ComponentPresentationType;
import com.divudi.domain.core.data.web.TemplateComponentType;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.PatientFormEntry;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Entity
public class CaptureComponent implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: CaptureComponent.description
    private String description;

    @Enumerated(value = EnumType.STRING)
    private TemplateComponentType type;

    @ManyToOne
    private CaptureComponent parent;

    @Enumerated(value = EnumType.STRING)
    private ComponentPresentationType componentPresentationType;

    @Enumerated(value = EnumType.STRING)
    private ComponentDataType componentDataType;

    @ManyToOne
    private DesignComponent designComponent;

    private Double doubleValue;

    private Long longValue;

    private Integer intValue;

    private String shortTextValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: CaptureComponent.longTextValue
    private String longTextValue;

    private Integer ratingIntValue;

    private Byte[] byteArrayValue;

    private Boolean booleanValue;

    @ManyToOne
    private Item itemValue;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date dateValue;

    private String placeholder;

    @Column(name = "min_value")
    private Double minValue;

    @Column(name = "max_value")
    private Double maxValue;

    private Double stepSize;

    private Integer maxRating;

    private String onLabel;

    private String offLabel;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: CaptureComponent.editHtml
    private String editHtml;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: CaptureComponent.viewHtml
    private String viewHtml;

    @Transient
    private List<String> selectedValues;

    @ManyToOne
    private PatientFormEntry patientFormEntry;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    private static final String MULTI_SELECT_DELIMITER = "|";

    private static final String MULTI_SELECT_DELIMITER_REGEX = "\\|";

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
        if (!(object instanceof CaptureComponent)) {
            return false;
        }
        CaptureComponent other = (CaptureComponent) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.bean.web.CaptureComponent[ id=" + id) + " ]";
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

    public CaptureComponent getParent() {
        return parent;
    }

    public void setParent(CaptureComponent parent) {
        this.parent = parent;
    }

    public DesignComponent getDesignComponent() {
        return designComponent;
    }

    public void setDesignComponent(DesignComponent designComponent) {
        this.designComponent = designComponent;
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

    public Double getDoubleValue() {
        return doubleValue;
    }

    public void setDoubleValue(Double doubleValue) {
        this.doubleValue = doubleValue;
    }

    public Long getLongValue() {
        return longValue;
    }

    public void setLongValue(Long longValue) {
        this.longValue = longValue;
    }

    public Integer getIntValue() {
        return intValue;
    }

    public void setIntValue(Integer intValue) {
        this.intValue = intValue;
    }

    public String getShortTextValue() {
        return shortTextValue;
    }

    public void setShortTextValue(String shortTextValue) {
        this.shortTextValue = shortTextValue;
    }

    public String getLongTextValue() {
        return longTextValue;
    }

    public void setLongTextValue(String longTextValue) {
        this.longTextValue = longTextValue;
    }

    public Integer getRatingIntValue() {
        return ratingIntValue;
    }

    public void setRatingIntValue(Integer ratingIntValue) {
        this.ratingIntValue = ratingIntValue;
    }

    public Byte[] getByteArrayValue() {
        return byteArrayValue;
    }

    public void setByteArrayValue(Byte[] byteArrayValue) {
        this.byteArrayValue = byteArrayValue;
    }

    public Boolean getBooleanValue() {
        return booleanValue;
    }

    public void setBooleanValue(Boolean booleanValue) {
        this.booleanValue = booleanValue;
    }

    public Date getDateValue() {
        return dateValue;
    }

    public void setDateValue(Date dateValue) {
        this.dateValue = dateValue;
    }

    public Item getItemValue() {
        return itemValue;
    }

    public void setItemValue(Item itemValue) {
        this.itemValue = itemValue;
    }

    public PatientFormEntry getPatientFormEntry() {
        return patientFormEntry;
    }

    public void setPatientFormEntry(PatientFormEntry patientFormEntry) {
        this.patientFormEntry = patientFormEntry;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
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

    public String getEditHtml() {
        return editHtml;
    }

    public void setEditHtml(String editHtml) {
        this.editHtml = editHtml;
    }

    public String getViewHtml() {
        return viewHtml;
    }

    public void setViewHtml(String viewHtml) {
        this.viewHtml = viewHtml;
    }

    public List<String> getSelectedValues() {
        if (selectedValues == null) {
            if (longTextValue != null && !longTextValue.trim().isEmpty()) {
                selectedValues = new ArrayList<>(Arrays.asList(longTextValue.split(MULTI_SELECT_DELIMITER_REGEX)));
            } else {
                selectedValues = new ArrayList<>();
            }
        }
        return selectedValues;
    }

    public void setSelectedValues(List<String> selectedValues) {
        this.selectedValues = selectedValues;
        if ((selectedValues == null) || selectedValues.isEmpty()) {
            this.longTextValue = null;
        } else {
            this.longTextValue = selectedValues.stream().collect(Collectors.joining(MULTI_SELECT_DELIMITER));
        }
    }
}
