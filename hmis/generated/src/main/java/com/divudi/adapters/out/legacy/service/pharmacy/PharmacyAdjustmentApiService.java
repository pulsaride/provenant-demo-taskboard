package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.web.context.annotation.RequestScope;
import com.divudi.domain.core.data.dto.adjustment.AdjustmentResponseDTO; import com.divudi.domain.core.data.dto.adjustment.BackfillResultDTO; import com.divudi.domain.core.data.dto.adjustment.ExpiryDateAdjustmentDTO; import com.divudi.domain.core.data.dto.adjustment.PurchaseRateAdjustmentDTO; import com.divudi.domain.core.data.dto.adjustment.RetailRateAdjustmentDTO; import com.divudi.domain.core.data.dto.adjustment.StockQuantityAdjustmentDTO;

import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class PharmacyAdjustmentApiService implements Serializable {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private PharmacyBfdBackfillService bfdBackfillService;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    private final ConfigOptionApplicationController configOptionApplicationController;

    public PharmacyAdjustmentApiService(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    // TODO(body: retention_unresolved_type_name)
    @Transactional
    public AdjustmentResponseDTO adjustStockQuantity(StockQuantityAdjustmentDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustStockQuantity — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Transactional
    public AdjustmentResponseDTO adjustRetailRate(RetailRateAdjustmentDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustRetailRate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Transactional
    public AdjustmentResponseDTO adjustExpiryDate(ExpiryDateAdjustmentDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustExpiryDate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Transactional
    public AdjustmentResponseDTO adjustPurchaseRate(PurchaseRateAdjustmentDTO request, WebUser user) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustPurchaseRate — see lower::lir's module docs");
    }

    @Transactional
    public BackfillResultDTO backfillFinanceDetails(Bill bill, boolean apply) {
        return toDto(bfdBackfillService.applyToBill(bill, apply, "Backfill via the pharmacy adjustment API", "API caller", null));
    }

    // TODO(body: retention_unresolved_type_name)
    private BackfillResultDTO toDto(PharmacyBfdBackfillService.BillBackfillResult r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Transactional
    public java.util.List<BackfillResultDTO> backfillFinanceDetailsForDepartment(Department department, java.util.Date fromDate, java.util.Date toDate, boolean apply) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for backfillFinanceDetailsForDepartment — see lower::lir's module docs");
    }

    public java.util.List<BackfillResultDTO> backfillFinanceDetailsForDepartment(Long departmentId, String fromDateStr, String toDateStr, boolean apply) throws Exception {
        Department department = loadAndValidateDepartment(departmentId);
        Date fromDate = parseDate(fromDateStr);
        Date toDate = endOfDay(parseDate(toDateStr));
        return backfillFinanceDetailsForDepartment(department, fromDate, toDate, apply);
    }

    private void validateStockQuantityRequest(StockQuantityAdjustmentDTO request) throws Exception {
        if (request.getStockId() == null) {
            throw new Exception("Stock ID is required");
        }
        if (request.getNewQuantity() == null) {
            throw new Exception("New quantity is required");
        }
        if (request.getComment() == null || request.getComment().trim().isEmpty()) {
            throw new Exception("Comment is required");
        }
        if (request.getDepartmentId() == null) {
            throw new Exception("Department ID is required");
        }
    }

    private void validateRetailRateRequest(RetailRateAdjustmentDTO request) throws Exception {
        if (request.getStockId() == null) {
            throw new Exception("Stock ID is required");
        }
        if (request.getNewRetailRate() == null) {
            throw new Exception("New retail rate is required");
        }
        if (request.getNewRetailRate() < 0) {
            throw new Exception("Retail rate cannot be negative");
        }
        if (request.getComment() == null || request.getComment().trim().isEmpty()) {
            throw new Exception("Comment is required");
        }
        if (request.getDepartmentId() == null) {
            throw new Exception("Department ID is required");
        }
    }

    private void validateExpiryDateRequest(ExpiryDateAdjustmentDTO request) throws Exception {
        if (request.getStockId() == null) {
            throw new Exception("Stock ID is required");
        }
        if (request.getNewExpiryDate() == null || request.getNewExpiryDate().trim().isEmpty()) {
            throw new Exception("New expiry date is required");
        }
        if (request.getComment() == null || request.getComment().trim().isEmpty()) {
            throw new Exception("Comment is required");
        }
        if (request.getDepartmentId() == null) {
            throw new Exception("Department ID is required");
        }
    }

    private void validatePurchaseRateRequest(PurchaseRateAdjustmentDTO request) throws Exception {
        if (request.getStockId() == null) {
            throw new Exception("Stock ID is required");
        }
        if (request.getNewPurchaseRate() == null) {
            throw new Exception("New purchase rate is required");
        }
        if (request.getNewPurchaseRate() < 0) {
            throw new Exception("Purchase rate cannot be negative");
        }
        if (request.getComment() == null || request.getComment().trim().isEmpty()) {
            throw new Exception("Comment is required");
        }
        if (request.getDepartmentId() == null) {
            throw new Exception("Department ID is required");
        }
    }

    private Stock loadAndValidateStock(Long stockId) throws Exception {
        Stock stock = stockFacade.find(stockId);
        if (stock == null) {
            throw new Exception("Stock not found with ID: " + stockId);
        }
        if (stock.getItemBatch() == null) {
            throw new Exception("Stock does not have associated item batch");
        }
        return stock;
    }

    private Department loadAndValidateDepartment(Long departmentId) throws Exception {
        Department department = departmentFacade.find(departmentId);
        if (department == null) {
            throw new Exception("Department not found with ID: " + departmentId);
        }
        return department;
    }

    private Date parseDate(String dateString) throws Exception {
        try {
            SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
            return dateFormat.parse(dateString);
        } catch (ParseException e) {
            throw new Exception("Invalid date format. Expected yyyy-MM-dd");
        }
    }

    private Date normalizeToEndOfMonth(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH));
        return cal.getTime();
    }

    Date endOfDay(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        return cal.getTime();
    }

    private Bill createStockAdjustmentBill(String comment, WebUser user, Department department) {
        Bill bill = new Bill();
        bill.setBillDate(Calendar.getInstance().getTime());
        bill.setBillTime(Calendar.getInstance().getTime());
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(user);
        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearlyInNewTransaction(department, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT);
        bill.setDeptId(deptId);
        bill.setInsId(deptId);
        bill.setBillType(BillType.PharmacyAdjustmentDepartmentStock);
        bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT);
        bill.setDepartment(department);
        bill.setInstitution(department.getInstitution());
        bill.setFromDepartment(department);
        bill.setFromInstitution(department.getInstitution());
        bill.setComments(comment);
        billFacade.create(bill);
        return bill;
    }

    private Bill createRetailRateAdjustmentBill(String comment, WebUser user, Department department) {
        Bill bill = new Bill();
        bill.setBillDate(Calendar.getInstance().getTime());
        bill.setBillTime(Calendar.getInstance().getTime());
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(user);
        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearlyInNewTransaction(department, BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT);
        bill.setDeptId(deptId);
        bill.setInsId(deptId);
        bill.setBillType(BillType.PharmacyAdjustmentSaleRate);
        bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT);
        bill.setDepartment(department);
        bill.setInstitution(department.getInstitution());
        bill.setFromDepartment(department);
        bill.setFromInstitution(department.getInstitution());
        bill.setComments(comment);
        billFacade.create(bill);
        return bill;
    }

    private Bill createExpiryDateAdjustmentBill(String comment, WebUser user, Department department) {
        Bill bill = new Bill();
        bill.setBillDate(Calendar.getInstance().getTime());
        bill.setBillTime(Calendar.getInstance().getTime());
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(user);
        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearlyInNewTransaction(department, BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT);
        bill.setDeptId(deptId);
        bill.setInsId(deptId);
        bill.setBillType(BillType.PharmacyAdjustmentExpiryDate);
        bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT);
        bill.setDepartment(department);
        bill.setInstitution(department.getInstitution());
        bill.setFromDepartment(department);
        bill.setFromInstitution(department.getInstitution());
        bill.setComments(comment);
        billFacade.create(bill);
        return bill;
    }

    private Bill createPurchaseRateAdjustmentBill(String comment, WebUser user, Department department) {
        Bill bill = new Bill();
        bill.setBillDate(Calendar.getInstance().getTime());
        bill.setBillTime(Calendar.getInstance().getTime());
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(user);
        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearlyInNewTransaction(department, BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT);
        bill.setDeptId(deptId);
        bill.setInsId(deptId);
        bill.setBillType(BillType.PharmacyAdjustmentPurchaseRate);
        bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT);
        bill.setDepartment(department);
        bill.setInstitution(department.getInstitution());
        bill.setFromDepartment(department);
        bill.setFromInstitution(department.getInstitution());
        bill.setComments(comment);
        billFacade.create(bill);
        return bill;
    }

    private PharmaceuticalBillItem createStockAdjustmentBillItem(Bill bill, Stock stock, double quantityChange, double beforeQty, double afterQty, WebUser user) {
        double retailsaleRate = stock.getItemBatch().getRetailsaleRate();
        Double costRateObj = stock.getItemBatch().getCostRate();
        double costRate = (costRateObj != null) ? costRateObj : stock.getItemBatch().getPurcahseRate();
        double purchaseRate = stock.getItemBatch().getPurcahseRate();

        double deltaRetailValue = quantityChange * retailsaleRate;
        double deltaCostValue = quantityChange * costRate;
        double deltaPurchaseValue = quantityChange * purchaseRate;

        BillItem billItem = new BillItem();
        billItem.setItem(stock.getItemBatch().getItem());
        billItem.setQty(quantityChange);
        billItem.setGrossValue(Math.abs(deltaRetailValue));
        billItem.setNetRate(retailsaleRate);
        billItem.setNetValue(deltaRetailValue);
        billItem.setDiscount(billItem.getGrossValue() - billItem.getNetValue());
        billItem.setInwardChargeType(InwardChargeType.Medicine);
        billItem.setBill(bill);
        billItem.setSearialNo(1);
        billItem.setCreatedAt(Calendar.getInstance().getTime());
        billItem.setCreater(user);

        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setStock(stock);
        pharmaceuticalBillItem.setDoe(stock.getItemBatch().getDateOfExpire());
        pharmaceuticalBillItem.setFreeQty(0.0f);
        pharmaceuticalBillItem.setItemBatch(stock.getItemBatch());
        pharmaceuticalBillItem.setBeforeAdjustmentValue(beforeQty);
        pharmaceuticalBillItem.setQty(quantityChange);
        pharmaceuticalBillItem.setAfterAdjustmentValue(afterQty);

        billItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);
        pharmaceuticalBillItem.setBillItem(billItem);

        billItemFacade.create(billItem);

        // Populate BillFinanceDetails + bill totals so the F15 report's Adjustment
        // Transactions section reconciles Opening + ... + Adjustments = Closing.
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(bill);
            bill.setBillFinanceDetails(bfd);
        }
        bfd.setTotalRetailSaleValue(BigDecimal.valueOf(deltaRetailValue));
        bfd.setTotalCostValue(BigDecimal.valueOf(deltaCostValue));
        bfd.setGrossTotal(BigDecimal.valueOf(Math.abs(deltaRetailValue)));
        bfd.setNetTotal(BigDecimal.valueOf(deltaRetailValue));
        bfd.setTotalQuantity(BigDecimal.valueOf(Math.abs(quantityChange)));
        bfd.setTotalBeforeAdjustmentValue(BigDecimal.valueOf(beforeQty * retailsaleRate));
        bfd.setTotalAfterAdjustmentValue(BigDecimal.valueOf(afterQty * retailsaleRate));
        // A quantity change moves stock value at cost, purchase, AND retail rates
        // simultaneously - populate all three so each F15 report column reconciles.
        bfd.setTotalPurchaseValue(BigDecimal.valueOf(deltaPurchaseValue));
        bfd.setTotalWholesaleValue(BigDecimal.ZERO);

        bill.setTotal(Math.abs(deltaRetailValue));
        bill.setNetTotal(deltaRetailValue);
        billFacade.edit(bill);

        return pharmaceuticalBillItem;
    }

    private PharmaceuticalBillItem createRetailRateAdjustmentBillItem(Bill bill, Stock stock, double oldRetailRate, double newRetailRate, double rateChange, double changeValue, WebUser user) {
        BillItem billItem = new BillItem();
        billItem.setItem(stock.getItemBatch().getItem());
        billItem.setQty(stock.getStock());
        billItem.setRate(newRetailRate);
        billItem.setGrossValue(Math.abs(changeValue));
        billItem.setNetValue(changeValue);
        billItem.setInwardChargeType(InwardChargeType.Medicine);
        billItem.setBill(bill);
        billItem.setSearialNo(1);
        billItem.setCreatedAt(Calendar.getInstance().getTime());
        billItem.setCreater(user);
        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setStock(stock);
        pharmaceuticalBillItem.setDoe(stock.getItemBatch().getDateOfExpire());
        pharmaceuticalBillItem.setItemBatch(stock.getItemBatch());
        pharmaceuticalBillItem.setQty(stock.getStock());
        pharmaceuticalBillItem.setRetailRate(oldRetailRate);
        pharmaceuticalBillItem.setLastPurchaseRate(newRetailRate);
        pharmaceuticalBillItem.setFreeQty((float) (rateChange));
        pharmaceuticalBillItem.setBeforeAdjustmentValue(oldRetailRate);
        pharmaceuticalBillItem.setAfterAdjustmentValue(newRetailRate);
        billItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);
        pharmaceuticalBillItem.setBillItem(billItem);
        billItemFacade.create(billItem);
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(bill);
            bill.setBillFinanceDetails(bfd);
        }
        bfd.setTotalRetailSaleValue(BigDecimal.valueOf(changeValue));
        bfd.setGrossTotal(BigDecimal.valueOf(Math.abs(changeValue)));
        bfd.setNetTotal(BigDecimal.valueOf(changeValue));
        bfd.setTotalQuantity(BigDecimal.valueOf(stock.getStock()));
        bfd.setTotalBeforeAdjustmentValue(BigDecimal.valueOf(stock.getStock() * oldRetailRate));
        bfd.setTotalAfterAdjustmentValue(BigDecimal.valueOf(stock.getStock() * newRetailRate));
        bfd.setTotalCostValue(BigDecimal.ZERO);
        bfd.setTotalPurchaseValue(BigDecimal.ZERO);
        bfd.setTotalWholesaleValue(BigDecimal.ZERO);
        bill.setTotal(Math.abs(changeValue));
        bill.setNetTotal(changeValue);
        billFacade.edit(bill);
        return pharmaceuticalBillItem;
    }

    private PharmaceuticalBillItem createExpiryDateAdjustmentBillItem(Bill bill, Stock stock, Date oldExpiryDate, Date newExpiryDate, WebUser user) {
        BillItem billItem = new BillItem();
        billItem.setItem(stock.getItemBatch().getItem());
        billItem.setQty(0.0);
        billItem.setGrossValue(0.0);
        billItem.setNetValue(0.0);
        billItem.setInwardChargeType(InwardChargeType.Medicine);
        billItem.setBill(bill);
        billItem.setSearialNo(1);
        billItem.setCreatedAt(Calendar.getInstance().getTime());
        billItem.setCreater(user);
        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setStock(stock);
        pharmaceuticalBillItem.setDoe(newExpiryDate);
        pharmaceuticalBillItem.setItemBatch(stock.getItemBatch());
        pharmaceuticalBillItem.setQty(0.0);
        pharmaceuticalBillItem.setBeforeAdjustmentExpiry(oldExpiryDate);
        pharmaceuticalBillItem.setAfterAdjustmentExpiry(newExpiryDate);
        billItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);
        pharmaceuticalBillItem.setBillItem(billItem);
        billItemFacade.create(billItem);
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(bill);
            bill.setBillFinanceDetails(bfd);
        }
        bfd.setTotalRetailSaleValue(BigDecimal.ZERO);
        bfd.setTotalCostValue(BigDecimal.ZERO);
        bfd.setTotalPurchaseValue(BigDecimal.ZERO);
        bfd.setTotalWholesaleValue(BigDecimal.ZERO);
        bfd.setGrossTotal(BigDecimal.ZERO);
        bfd.setNetTotal(BigDecimal.ZERO);
        bfd.setTotalQuantity(BigDecimal.ZERO);
        bfd.setTotalBeforeAdjustmentValue(BigDecimal.ZERO);
        bfd.setTotalAfterAdjustmentValue(BigDecimal.ZERO);
        bill.setTotal(0.0);
        bill.setNetTotal(0.0);
        billFacade.edit(bill);
        return pharmaceuticalBillItem;
    }

    private PharmaceuticalBillItem createPurchaseRateAdjustmentBillItem(Bill bill, Stock stock, double oldPurchaseRate, double newPurchaseRate, double rateChange, double changeValue, WebUser user) {
        BillItem billItem = new BillItem();
        billItem.setItem(stock.getItemBatch().getItem());
        billItem.setQty(stock.getStock());
        billItem.setRate(newPurchaseRate);
        billItem.setGrossValue(Math.abs(changeValue));
        billItem.setNetValue(changeValue);
        billItem.setInwardChargeType(InwardChargeType.Medicine);
        billItem.setBill(bill);
        billItem.setSearialNo(1);
        billItem.setCreatedAt(Calendar.getInstance().getTime());
        billItem.setCreater(user);
        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setStock(stock);
        pharmaceuticalBillItem.setDoe(stock.getItemBatch().getDateOfExpire());
        pharmaceuticalBillItem.setItemBatch(stock.getItemBatch());
        pharmaceuticalBillItem.setQty(stock.getStock());
        pharmaceuticalBillItem.setPurchaseRate(oldPurchaseRate);
        pharmaceuticalBillItem.setLastPurchaseRate(newPurchaseRate);
        pharmaceuticalBillItem.setFreeQty((float) (rateChange));
        pharmaceuticalBillItem.setBeforeAdjustmentValue(oldPurchaseRate);
        pharmaceuticalBillItem.setAfterAdjustmentValue(newPurchaseRate);
        billItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);
        pharmaceuticalBillItem.setBillItem(billItem);
        billItemFacade.create(billItem);
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(bill);
            bill.setBillFinanceDetails(bfd);
        }
        bfd.setTotalPurchaseValue(BigDecimal.valueOf(changeValue));
        bfd.setGrossTotal(BigDecimal.valueOf(Math.abs(changeValue)));
        bfd.setNetTotal(BigDecimal.valueOf(changeValue));
        bfd.setTotalQuantity(BigDecimal.valueOf(stock.getStock()));
        bfd.setTotalBeforeAdjustmentValue(BigDecimal.valueOf(stock.getStock() * oldPurchaseRate));
        bfd.setTotalAfterAdjustmentValue(BigDecimal.valueOf(stock.getStock() * newPurchaseRate));
        bfd.setTotalCostValue(BigDecimal.ZERO);
        bfd.setTotalRetailSaleValue(BigDecimal.ZERO);
        bfd.setTotalWholesaleValue(BigDecimal.ZERO);
        bill.setTotal(Math.abs(changeValue));
        bill.setNetTotal(changeValue);
        billFacade.edit(bill);
        return pharmaceuticalBillItem;
    }
}
