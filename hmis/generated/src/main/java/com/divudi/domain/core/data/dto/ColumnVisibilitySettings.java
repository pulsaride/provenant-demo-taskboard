package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.util.HashMap;
import java.util.Map;

public class ColumnVisibilitySettings implements Serializable {

    public ColumnVisibilitySettings() {
        this.columnVisible = new HashMap<>();
        this.columnOrder = new HashMap<>();
    }

    private static final long serialVersionUID = 1L;

    private Map<String, Boolean> columnVisible;

    private Map<String, Integer> columnOrder;

    private Integer pageSize;

    private String sortField;

    private String sortOrder;

    public boolean isColumnVisible(String columnId) {
        return columnVisible.getOrDefault(columnId, true);
    }

    public void setColumnVisible(String columnId, boolean visible) {
        columnVisible.put(columnId, visible);
    }

    public Integer getColumnOrder(String columnId) {
        return columnOrder.get(columnId);
    }

    public void setColumnOrder(String columnId, Integer order) {
        columnOrder.put(columnId, order);
    }

    public Map<String, Boolean> getColumnVisible() {
        return columnVisible;
    }

    public void setColumnVisible(Map<String, Boolean> columnVisible) {
        this.columnVisible = columnVisible;
    }

    public Map<String, Integer> getColumnOrder() {
        return columnOrder;
    }

    public void setColumnOrder(Map<String, Integer> columnOrder) {
        this.columnOrder = columnOrder;
    }

    public Integer getPageSize() {
        return pageSize;
    }

    public void setPageSize(Integer pageSize) {
        this.pageSize = pageSize;
    }

    public String getSortField() {
        return sortField;
    }

    public void setSortField(String sortField) {
        this.sortField = sortField;
    }

    public String getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(String sortOrder) {
        this.sortOrder = sortOrder;
    }
}
