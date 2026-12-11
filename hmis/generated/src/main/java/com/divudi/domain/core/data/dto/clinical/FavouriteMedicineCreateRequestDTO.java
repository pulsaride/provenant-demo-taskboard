package com.divudi.domain.core.data.dto.clinical;

import java.io.Serializable;

public class FavouriteMedicineCreateRequestDTO implements Serializable {

    public FavouriteMedicineCreateRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private String itemName;

    private String itemType;

    private Double fromYears;

    private Double toYears;

    private String type;

    private String categoryName;

    private Double dose;

    private String doseUnitName;

    private String frequencyUnitName;

    private Double duration;

    private String durationUnitName;

    private Double issue;

    private String issueUnitName;

    private boolean indoor = false;

    private String sex;

    private Double orderNo;

    private String forItemName;

    private boolean createMissingEntities = false;

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public Double getFromYears() {
        return fromYears;
    }

    public void setFromYears(Double fromYears) {
        this.fromYears = fromYears;
    }

    public Double getToYears() {
        return toYears;
    }

    public void setToYears(Double toYears) {
        this.toYears = toYears;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public Double getDose() {
        return dose;
    }

    public void setDose(Double dose) {
        this.dose = dose;
    }

    public String getDoseUnitName() {
        return doseUnitName;
    }

    public void setDoseUnitName(String doseUnitName) {
        this.doseUnitName = doseUnitName;
    }

    public String getFrequencyUnitName() {
        return frequencyUnitName;
    }

    public void setFrequencyUnitName(String frequencyUnitName) {
        this.frequencyUnitName = frequencyUnitName;
    }

    public Double getDuration() {
        return duration;
    }

    public void setDuration(Double duration) {
        this.duration = duration;
    }

    public String getDurationUnitName() {
        return durationUnitName;
    }

    public void setDurationUnitName(String durationUnitName) {
        this.durationUnitName = durationUnitName;
    }

    public Double getIssue() {
        return issue;
    }

    public void setIssue(Double issue) {
        this.issue = issue;
    }

    public String getIssueUnitName() {
        return issueUnitName;
    }

    public void setIssueUnitName(String issueUnitName) {
        this.issueUnitName = issueUnitName;
    }

    public boolean isIndoor() {
        return indoor;
    }

    public void setIndoor(boolean indoor) {
        this.indoor = indoor;
    }

    public String getSex() {
        return sex;
    }

    public void setSex(String sex) {
        this.sex = sex;
    }

    public Double getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(Double orderNo) {
        this.orderNo = orderNo;
    }

    public String getForItemName() {
        return forItemName;
    }

    public void setForItemName(String forItemName) {
        this.forItemName = forItemName;
    }

    public boolean isCreateMissingEntities() {
        return createMissingEntities;
    }

    public void setCreateMissingEntities(boolean createMissingEntities) {
        this.createMissingEntities = createMissingEntities;
    }

    public boolean isValid() {
        return itemName != null && !itemName.trim().isEmpty() &&
               itemType != null && !itemType.trim().isEmpty() &&
               fromYears != null && fromYears >= 0 &&
               toYears != null && toYears >= 0 &&
               fromYears < toYears;
    }

    @Override
    public String toString() {
        return "FavouriteMedicineCreateRequestDTO{" +
                "itemName='" + itemName + '\'' +
                ", itemType='" + itemType + '\'' +
                ", fromYears=" + fromYears +
                ", toYears=" + toYears +
                ", categoryName='" + categoryName + '\'' +
                ", dose=" + dose +
                ", doseUnitName='" + doseUnitName + '\'' +
                ", frequencyUnitName='" + frequencyUnitName + '\'' +
                ", duration=" + duration +
                ", durationUnitName='" + durationUnitName + '\'' +
                ", createMissingEntities=" + createMissingEntities +
                '}';
    }
}
