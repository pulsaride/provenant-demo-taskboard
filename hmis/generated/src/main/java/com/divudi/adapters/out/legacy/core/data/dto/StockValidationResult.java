package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.entity.pharmacy.Stock;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class StockValidationResult implements Serializable {

    public StockValidationResult() {
        this.valid = false;
        this.lockedStocks = new HashMap<>();
        this.errors = new ArrayList<>();
    }

    public StockValidationResult(boolean valid) {
        this();
        this.valid = valid;
    }

    private static final long serialVersionUID = 1L;

    private boolean valid;

    private Map<Long, Stock> lockedStocks;

    private List<StockValidationError> errors;

    private String auditEventId;

    public void addError(StockValidationError error) {
        if (this.errors == null) {
            this.errors = new ArrayList<>();
        }
        this.errors.add(error);
        this.valid = false;
    }

    public void addLockedStock(Long stockId, Stock stock) {
        if (this.lockedStocks == null) {
            this.lockedStocks = new HashMap<>();
        }
        this.lockedStocks.put(stockId, stock);
    }

    public boolean hasErrors() {
        return errors != null && !errors.isEmpty();
    }

    public int getErrorCount() {
        return errors != null ? errors.size() : 0;
    }

    public int getLockedStockCount() {
        return lockedStocks != null ? lockedStocks.size() : 0;
    }

    public String getFormattedErrorMessage() {
        if (!hasErrors()) {
            return "";
        }

        StringBuilder sb = new StringBuilder();
        sb.append("Insufficient stock for the following items:\n");
        for (StockValidationError error : errors) {
            sb.append("- ").append(error.getErrorMessage()).append("\n");
        }
        return sb.toString();
    }

    public boolean isValid() {
        return valid;
    }

    public void setValid(boolean valid) {
        this.valid = valid;
    }

    public Map<Long, Stock> getLockedStocks() {
        return lockedStocks;
    }

    public void setLockedStocks(Map<Long, Stock> lockedStocks) {
        this.lockedStocks = lockedStocks;
    }

    public List<StockValidationError> getErrors() {
        return errors;
    }

    public void setErrors(List<StockValidationError> errors) {
        this.errors = errors;
    }

    public String getAuditEventId() {
        return auditEventId;
    }

    public void setAuditEventId(String auditEventId) {
        this.auditEventId = auditEventId;
    }

    @Override
    public String toString() {
        return "StockValidationResult{" +
                "valid=" + valid +
                ", lockedStockCount=" + getLockedStockCount() +
                ", errorCount=" + getErrorCount() +
                ", auditEventId='" + auditEventId + '\'' +
                '}';
    }
}
