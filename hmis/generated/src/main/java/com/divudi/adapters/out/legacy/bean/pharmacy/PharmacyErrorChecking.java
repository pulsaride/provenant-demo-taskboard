package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.PharmacyBinCardDTO;
import com.divudi.core.data.reports.PharmacyReports;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyErrorCheckingEjb;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyErrorChecking implements Serializable {

    public PharmacyErrorChecking() {
    }

    @Autowired
    @Lazy
    PharmacyErrorCheckingEjb ejb;

    @Inject
    StockHistoryController stockHistoryController;

    @Inject
    ReportTimerController reportTimerController;

    List<BillItem> billItems;

    private List<StockHistory> stockHistories;

    private List<PharmacyBinCardDTO> binCardEntries;

    Date fromDate;

    Date toDate;

    Item item;

    List<Bill> mismatchPreBills;

    Department department;

    double calculatedStock;

    double calculatedSaleValue;

    double calculatedPurchaseValue;

    double currentStock;

    double currentSaleValue;

    double currentPurchaseValue;

    private double binCardTotalIn;

    private double binCardTotalOut;

    private boolean includeArchived = false;

    @Named
    @Inject
    private SessionController sessionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    public void listMismatchPreBills() {
        mismatchPreBills = getEjb().errPreBills(department);
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    // TODO(body: retention_calls_stubbed_member:calculateTotals4)
    public void listPharmacyMovement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyMovement — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateTotals4)
    public void processBinCardItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBinCardItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void processBinCard() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBinCard — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void processBinCardWithDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBinCardWithDTO — see lower::lir's module docs");
    }

    private void calculateBinCardTotals() {
        binCardTotalIn = 0;
        binCardTotalOut = 0;
        if (binCardEntries != null) {
            for (PharmacyBinCardDTO dto : binCardEntries) {
                if(List.of(BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT, 
                        BillTypeAtomic.PHARMACY_COST_RATE_ADJUSTMENT,
                        BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT).contains(dto.getBillTypeAtomic())){
                    continue;
                }
                double qtyPlusFree = dto.getTransQtyPlusFreeQty();
                if (qtyPlusFree > 0) {
                    binCardTotalIn += qtyPlusFree;
                } else if (qtyPlusFree < 0) {
                    binCardTotalOut += Math.abs(qtyPlusFree);
                }
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:processBinCardWithDTO)
    public void processItemBinCardWithDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processItemBinCardWithDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:processBinCardWithDTO)
    public void processBatchBinCardWithDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBatchBinCardWithDTO — see lower::lir's module docs");
    }

    public void listPharmacyMovementByDateRange() {
        billItems = getEjb().allBillItemsByDate(item, department, fromDate, toDate);
    }

    public void listPharmacyMovementByDateRangeOnlyStockChange() {
        Date startTime = new Date();
        billItems = getEjb().allBillItemsByDateOnlyStock(item, department, fromDate, toDate);
    }

    // TODO(body: retention_calls_stubbed_member:calculateTotals4)
    public void listPharmacyMovementNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyMovementNew — see lower::lir's module docs");
    }

    public double getItemStock() {
        return getPharmacyBean().getItemStockQty(item, department);
    }

    public void calculateTotals2() {
        calculatedStock = 0.0;
        calculatedSaleValue = 0.0;
        calculatedPurchaseValue = 0.0;
        currentStock = 0.0;
        currentSaleValue = 0.0;
        currentPurchaseValue = 0.0;
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyGrnBill, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PharmacyGrnBill, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PharmacyGrnReturn, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyGrnReturn, new CancelledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyPurchaseBill, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PharmacyPurchaseBill, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PurchaseReturn, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PurchaseReturn, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQtyPreDiduction(BillType.PharmacyPre, new PreBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyPre, new RefundBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PharmacyTransferIssue, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyTransferIssue, new CancelledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.PharmacyTransferReceive, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.PharmacyTransferReceive, new CancelledBill(), department, item);
    }

    // TODO(body: retained_name_unbound)
    public void calculateTotals4() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotals4 — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public void calculateTotals3() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotals3 — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public void calculateTotals(List<BillItem> bis) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotals — see lower::lir's module docs");
    }

    public PharmacyErrorCheckingEjb getEjb() {
        return ejb;
    }

    public void setEjb(PharmacyErrorCheckingEjb ejb) {
        this.ejb = ejb;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public List<Bill> getMismatchPreBills() {
        return mismatchPreBills;
    }

    public void setMismatchPreBills(List<Bill> mismatchPreBills) {
        this.mismatchPreBills = mismatchPreBills;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public double getCalculatedStock() {
        return calculatedStock;
    }

    public void setCalculatedStock(double calculatedStock) {
        this.calculatedStock = calculatedStock;
    }

    public double getCalculatedSaleValue() {
        return calculatedSaleValue;
    }

    public void setCalculatedSaleValue(double calculatedSaleValue) {
        this.calculatedSaleValue = calculatedSaleValue;
    }

    public double getCalculatedPurchaseValue() {
        return calculatedPurchaseValue;
    }

    public void setCalculatedPurchaseValue(double calculatedPurchaseValue) {
        this.calculatedPurchaseValue = calculatedPurchaseValue;
    }

    public double getCurrentStock() {
        return currentStock;
    }

    public void setCurrentStock(double currentStock) {
        this.currentStock = currentStock;
    }

    public double getCurrentSaleValue() {
        return currentSaleValue;
    }

    public void setCurrentSaleValue(double currentSaleValue) {
        this.currentSaleValue = currentSaleValue;
    }

    public double getCurrentPurchaseValue() {
        return currentPurchaseValue;
    }

    public void setCurrentPurchaseValue(double currentPurchaseValue) {
        this.currentPurchaseValue = currentPurchaseValue;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public List<StockHistory> getStockHistories() {
        return stockHistories;
    }

    public void setStockHistories(List<StockHistory> stockHistories) {
        this.stockHistories = stockHistories;
    }

    public List<PharmacyBinCardDTO> getBinCardEntries() {
        return binCardEntries;
    }

    public void setBinCardEntries(List<PharmacyBinCardDTO> binCardEntries) {
        this.binCardEntries = binCardEntries;
    }

    public String getBatchColorClass(String batchNo) {
        if (batchNo == null || batchNo.trim().isEmpty()) {
            return "";
        }
        
        // Use hash code to get consistent color for same batch
        int hash = Math.abs(batchNo.hashCode());
        int colorIndex = hash % 10; // Use 10 different colors
        
        return "batch-color-" + colorIndex;
    }

    public double getBinCardTotalIn() {
        return binCardTotalIn;
    }

    public double getBinCardTotalOut() {
        return binCardTotalOut;
    }

    public double getBinCardNetTotal() {
        return binCardTotalIn - binCardTotalOut;
    }

    public boolean isIncludeArchived() {
        return includeArchived;
    }

    public void setIncludeArchived(boolean includeArchived) {
        this.includeArchived = includeArchived;
    }
}
