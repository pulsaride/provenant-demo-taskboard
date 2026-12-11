package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.ejb.PharmacyErrorCheckingEjb;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class StoreErrorChecking implements Serializable {

    public StoreErrorChecking() {
    }

    @Autowired
    @Lazy
    PharmacyErrorCheckingEjb ejb;

    List<BillItem> billItems;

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

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    StoreBean storeBean;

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

    public void listPharmacyMovementByDateRange() {
        billItems = getEjb().allBillItemsByDate(item, department, fromDate, toDate);
    }

    public void listPharmacyMovementByDateRangeOnlyStockChange() {
        billItems = getEjb().allBillItemsByDateOnlyStockStore(item, department, fromDate, toDate);
    }

    // TODO(body: retention_calls_stubbed_member:calculateTotals4)
    public void listPharmacyMovementNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyMovementNew — see lower::lir's module docs");
    }

    public double getItemStock() {
        return getStoreBean().getStockQty(item, department);
    }

    public void calculateTotals2() {
        calculatedStock = 0.0;
        calculatedSaleValue = 0.0;
        calculatedPurchaseValue = 0.0;
        currentStock = 0.0;
        currentSaleValue = 0.0;
        currentPurchaseValue = 0.0;
        calculatedStock += getEjb().getTotalQty(BillType.StoreGrnBill, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StoreGrnBill, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StoreGrnReturn, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StoreGrnReturn, new CancelledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StorePurchase, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StorePurchase, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StorePurchaseReturn, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StorePurchaseReturn, new CancelledBill(), department, item);
        calculatedStock -= getEjb().getTotalQtyPreDiduction(BillType.StorePre, new PreBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StorePre, new RefundBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StoreTransferIssue, new BilledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StoreTransferIssue, new CancelledBill(), department, item);
        calculatedStock += getEjb().getTotalQty(BillType.StoreTransferReceive, new BilledBill(), department, item);
        calculatedStock -= getEjb().getTotalQty(BillType.StoreTransferReceive, new CancelledBill(), department, item);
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
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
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

    public StoreBean getStoreBean() {
        return storeBean;
    }

    public void setStoreBean(StoreBean storeBean) {
        this.storeBean = storeBean;
    }
}
