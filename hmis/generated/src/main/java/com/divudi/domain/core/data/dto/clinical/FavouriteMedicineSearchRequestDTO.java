package com.divudi.domain.core.data.dto.clinical;

import java.io.Serializable;

public class FavouriteMedicineSearchRequestDTO implements Serializable {

    public FavouriteMedicineSearchRequestDTO() {
        this.limit = null;
        this.offset = 0;
        this.orderBy = "orderNo";
        this.orderDirection = "ASC";
    }

    private static final long serialVersionUID = 1L;

    private String query;

    private String itemType;

    private String categoryName;

    private Double ageYears;

    private Double fromYears;

    private Double toYears;

    private String sex;

    private Boolean indoor;

    private String forItemName;

    private Integer limit;

    private Integer offset;

    private String orderBy;

    private String orderDirection;

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public Double getAgeYears() {
        return ageYears;
    }

    public void setAgeYears(Double ageYears) {
        this.ageYears = ageYears;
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

    public String getSex() {
        return sex;
    }

    public void setSex(String sex) {
        this.sex = sex;
    }

    public Boolean getIndoor() {
        return indoor;
    }

    public void setIndoor(Boolean indoor) {
        this.indoor = indoor;
    }

    public String getForItemName() {
        return forItemName;
    }

    public void setForItemName(String forItemName) {
        this.forItemName = forItemName;
    }

    public Integer getLimit() {
        return limit;
    }

    public void setLimit(Integer limit) {
        this.limit = limit;
    }

    public Integer getOffset() {
        return offset;
    }

    public void setOffset(Integer offset) {
        this.offset = offset;
    }

    public String getOrderBy() {
        return orderBy;
    }

    public void setOrderBy(String orderBy) {
        this.orderBy = orderBy;
    }

    public String getOrderDirection() {
        return orderDirection;
    }

    public void setOrderDirection(String orderDirection) {
        this.orderDirection = orderDirection;
    }

    public boolean hasFilters() {
        return (query != null && !query.trim().isEmpty()) ||
               (itemType != null && !itemType.trim().isEmpty()) ||
               (categoryName != null && !categoryName.trim().isEmpty()) ||
               ageYears != null ||
               (fromYears != null || toYears != null) ||
               (sex != null && !sex.trim().isEmpty()) ||
               indoor != null ||
               (forItemName != null && !forItemName.trim().isEmpty());
    }

    public static String[] getValidOrderByFields() {
        return new String[]{"orderNo", "itemName", "fromYears", "toYears", "categoryName"};
    }

    public boolean isValidOrderDirection() {
        return "ASC".equalsIgnoreCase(orderDirection) || "DESC".equalsIgnoreCase(orderDirection);
    }

    @Override
    public String toString() {
        return "FavouriteMedicineSearchRequestDTO{" +
                "query='" + query + '\'' +
                ", itemType='" + itemType + '\'' +
                ", categoryName='" + categoryName + '\'' +
                ", ageYears=" + ageYears +
                ", fromYears=" + fromYears +
                ", toYears=" + toYears +
                ", sex='" + sex + '\'' +
                ", indoor=" + indoor +
                ", limit=" + limit +
                ", offset=" + offset +
                ", orderBy='" + orderBy + '\'' +
                ", orderDirection='" + orderDirection + '\'' +
                '}';
    }
}
