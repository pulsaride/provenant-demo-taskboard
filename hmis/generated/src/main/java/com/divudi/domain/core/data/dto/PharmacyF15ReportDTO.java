package com.divudi.domain.core.data.dto;

import java.util.List;

public class PharmacyF15ReportDTO {

    private String date;

    private Long departmentId;

    private String departmentName;

    private StockValueDTO openingStock;

    private BundleDTO sales;

    private BundleDTO purchases;

    private BundleDTO transfers;

    private BundleDTO adjustments;

    private StockValueDTO closingStock;

    private BalanceCheckDTO balanceCheck;

    private BundleDTO preBillStockMovements;

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public StockValueDTO getOpeningStock() {
        return openingStock;
    }

    public void setOpeningStock(StockValueDTO openingStock) {
        this.openingStock = openingStock;
    }

    public BundleDTO getSales() {
        return sales;
    }

    public void setSales(BundleDTO sales) {
        this.sales = sales;
    }

    public BundleDTO getPurchases() {
        return purchases;
    }

    public void setPurchases(BundleDTO purchases) {
        this.purchases = purchases;
    }

    public BundleDTO getTransfers() {
        return transfers;
    }

    public void setTransfers(BundleDTO transfers) {
        this.transfers = transfers;
    }

    public BundleDTO getAdjustments() {
        return adjustments;
    }

    public void setAdjustments(BundleDTO adjustments) {
        this.adjustments = adjustments;
    }

    public StockValueDTO getClosingStock() {
        return closingStock;
    }

    public void setClosingStock(StockValueDTO closingStock) {
        this.closingStock = closingStock;
    }

    public BalanceCheckDTO getBalanceCheck() {
        return balanceCheck;
    }

    public void setBalanceCheck(BalanceCheckDTO balanceCheck) {
        this.balanceCheck = balanceCheck;
    }

    public BundleDTO getPreBillStockMovements() {
        return preBillStockMovements;
    }

    public void setPreBillStockMovements(BundleDTO preBillStockMovements) {
        this.preBillStockMovements = preBillStockMovements;
    }

    public static class StockValueDTO {

        public StockValueDTO() {
        }

        public StockValueDTO(double retailRate, double costRate) {
            this.retailRate = retailRate;
            this.costRate = costRate;
        }

        public StockValueDTO(double retailRate, double costRate, double purchaseRate) {
            this.retailRate = retailRate;
            this.costRate = costRate;
            this.purchaseRate = purchaseRate;
        }
        private double retailRate;
        private double costRate;
        private double purchaseRate;

        public double getRetailRate() {
            return retailRate;
        }

        public void setRetailRate(double retailRate) {
            this.retailRate = retailRate;
        }

        public double getCostRate() {
            return costRate;
        }

        public void setCostRate(double costRate) {
            this.costRate = costRate;
        }

        public double getPurchaseRate() {
            return purchaseRate;
        }

        public void setPurchaseRate(double purchaseRate) {
            this.purchaseRate = purchaseRate;
        }
    }

    public static class BundleRowDTO {

        public BundleRowDTO() {
        }
        private String type;
        private double grossTotal;
        private double discount;
        private double serviceCharge;
        private double netTotal;
        private double stockValueAtCostRate;
        private double stockValueAtRetailRate;
        private double stockValueAtPurchaseRate;

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }

        public double getGrossTotal() {
            return grossTotal;
        }

        public void setGrossTotal(double grossTotal) {
            this.grossTotal = grossTotal;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getServiceCharge() {
            return serviceCharge;
        }

        public void setServiceCharge(double serviceCharge) {
            this.serviceCharge = serviceCharge;
        }

        public double getNetTotal() {
            return netTotal;
        }

        public void setNetTotal(double netTotal) {
            this.netTotal = netTotal;
        }

        public double getStockValueAtCostRate() {
            return stockValueAtCostRate;
        }

        public void setStockValueAtCostRate(double stockValueAtCostRate) {
            this.stockValueAtCostRate = stockValueAtCostRate;
        }

        public double getStockValueAtRetailRate() {
            return stockValueAtRetailRate;
        }

        public void setStockValueAtRetailRate(double stockValueAtRetailRate) {
            this.stockValueAtRetailRate = stockValueAtRetailRate;
        }

        public double getStockValueAtPurchaseRate() {
            return stockValueAtPurchaseRate;
        }

        public void setStockValueAtPurchaseRate(double stockValueAtPurchaseRate) {
            this.stockValueAtPurchaseRate = stockValueAtPurchaseRate;
        }
    }

    public static class BundleDTO {

        public BundleDTO() {
        }
        private List<BundleRowDTO> rows;
        private BundleRowDTO totals;

        public List<BundleRowDTO> getRows() {
            return rows;
        }

        public void setRows(List<BundleRowDTO> rows) {
            this.rows = rows;
        }

        public BundleRowDTO getTotals() {
            return totals;
        }

        public void setTotals(BundleRowDTO totals) {
            this.totals = totals;
        }
    }

    public static class BalanceCheckDTO {

        public BalanceCheckDTO() {
        }
        private double expectedClosingAtRetailRate;
        private double actualClosingAtRetailRate;
        private double discrepancyAtRetailRate;
        private boolean balanced;
        private double toleranceUsed;
        private String formula;

        public double getExpectedClosingAtRetailRate() {
            return expectedClosingAtRetailRate;
        }

        public void setExpectedClosingAtRetailRate(double v) {
            this.expectedClosingAtRetailRate = v;
        }

        public double getActualClosingAtRetailRate() {
            return actualClosingAtRetailRate;
        }

        public void setActualClosingAtRetailRate(double v) {
            this.actualClosingAtRetailRate = v;
        }

        public double getDiscrepancyAtRetailRate() {
            return discrepancyAtRetailRate;
        }

        public void setDiscrepancyAtRetailRate(double v) {
            this.discrepancyAtRetailRate = v;
        }

        public boolean isBalanced() {
            return balanced;
        }

        public void setBalanced(boolean balanced) {
            this.balanced = balanced;
        }

        public double getToleranceUsed() {
            return toleranceUsed;
        }

        public void setToleranceUsed(double toleranceUsed) {
            this.toleranceUsed = toleranceUsed;
        }

        public String getFormula() {
            return formula;
        }

        public void setFormula(String formula) {
            this.formula = formula;
        }
    }
}
