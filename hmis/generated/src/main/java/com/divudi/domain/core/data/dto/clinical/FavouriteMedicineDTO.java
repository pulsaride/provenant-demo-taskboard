package com.divudi.domain.core.data.dto.clinical;

import java.io.Serializable;

public class FavouriteMedicineDTO implements Serializable {

    public FavouriteMedicineDTO() {
    }

    public FavouriteMedicineDTO(Long id, String itemName, String itemType, Double fromYears, Double toYears, String categoryName, Double dose, String doseUnitName, String frequencyUnitName, Double duration, String durationUnitName, Double orderNo) {
        this.id = id;
        this.itemName = itemName;
        this.itemType = itemType;
        this.fromYears = fromYears;
        this.toYears = toYears;
        this.categoryName = categoryName;
        this.dose = dose;
        this.doseUnitName = doseUnitName;
        this.frequencyUnitName = frequencyUnitName;
        this.duration = duration;
        this.durationUnitName = durationUnitName;
        this.orderNo = orderNo;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String itemName;

    private String itemType;

    private Long itemId;

    private Double fromYears;

    private Double toYears;

    private String categoryName;

    private Long categoryId;

    private Double dose;

    private String doseUnitName;

    private Long doseUnitId;

    private String frequencyUnitName;

    private Long frequencyUnitId;

    private Double duration;

    private String durationUnitName;

    private Long durationUnitId;

    private Double issue;

    private String issueUnitName;

    private Long issueUnitId;

    private Double orderNo;

    private boolean indoor;

    private String sex;

    private String createdBy;

    private String createdAt;

    private String forItem;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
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

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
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

    public Long getDoseUnitId() {
        return doseUnitId;
    }

    public void setDoseUnitId(Long doseUnitId) {
        this.doseUnitId = doseUnitId;
    }

    public String getFrequencyUnitName() {
        return frequencyUnitName;
    }

    public void setFrequencyUnitName(String frequencyUnitName) {
        this.frequencyUnitName = frequencyUnitName;
    }

    public Long getFrequencyUnitId() {
        return frequencyUnitId;
    }

    public void setFrequencyUnitId(Long frequencyUnitId) {
        this.frequencyUnitId = frequencyUnitId;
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

    public Long getDurationUnitId() {
        return durationUnitId;
    }

    public void setDurationUnitId(Long durationUnitId) {
        this.durationUnitId = durationUnitId;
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

    public Long getIssueUnitId() {
        return issueUnitId;
    }

    public void setIssueUnitId(Long issueUnitId) {
        this.issueUnitId = issueUnitId;
    }

    public Double getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(Double orderNo) {
        this.orderNo = orderNo;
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

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }

    public String getForItem() {
        return forItem;
    }

    public void setForItem(String forItem) {
        this.forItem = forItem;
    }

    @Override
    public String toString() {
        return "FavouriteMedicineDTO{" +
                "id=" + id +
                ", itemName='" + itemName + '\'' +
                ", itemType='" + itemType + '\'' +
                ", fromYears=" + fromYears +
                ", toYears=" + toYears +
                ", categoryName='" + categoryName + '\'' +
                ", dose=" + dose +
                ", doseUnitName='" + doseUnitName + '\'' +
                ", frequencyUnitName='" + frequencyUnitName + '\'' +
                ", duration=" + duration +
                ", durationUnitName='" + durationUnitName + '\'' +
                '}';
    }
}
