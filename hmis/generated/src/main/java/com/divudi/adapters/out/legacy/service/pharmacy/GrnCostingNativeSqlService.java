package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.dto.pharmacy.GrnLineData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class GrnCostingNativeSqlService {

    @PersistenceContext
    private EntityManager em;

    private String tBill;

    private String tBillItem;

    private String tPharmBillItem;

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public long createDraftBill(long departmentId, long institutionId, Long referenceBillId, long createrId, String deptId, String insId, Long supplierInstitutionId, Long referenceInstitutionId, Long toInstitutionId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDraftBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateDraftBillHeader(long billId, String invoiceNumber, Date invoiceDate, String paymentMethod, Integer creditDuration, String bankRefNo, String chequeRefNo, String comments, String departmentType, double discount, long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDraftBillHeader — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateBillTotals(long billId, double netTotal, double total) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateBillExpenseTotals(long billId, double expenseTotal, double expensesConsideredForCosting, double expensesNotConsideredForCosting) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillExpenseTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateTotalBillValue(long billId, BigDecimal totalBillValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateTotalBillValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public SavedLineIds saveLine(long billId, GrnLineData line) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveLine — see lower::lir's module docs");
    }

    private double divide(double value, double divisor) {
        return divisor > 0 ? value / divisor : value;
    }

    private void saveBillItemFinanceDetails(long billItemId, GrnLineData line) {
        // Key the existing-row lookup on the resolved billItemId parameter,
        // not line.getBillItemId() -- the DTO field is unset on a first-ever
        // save (correctly falls through to "new" below either way), but a
        // future caller passing a resolved billItemId with an unset DTO
        // field would otherwise create and re-link a duplicate BIFD row.
        String jpql = "SELECT bi.billItemFinanceDetails FROM BillItem bi WHERE bi.id = :id";
        List<BillItemFinanceDetails> existing = em.createQuery(jpql, BillItemFinanceDetails.class)
                .setParameter("id", billItemId)
                .getResultList();
        BillItemFinanceDetails bifd = (existing != null && !existing.isEmpty() && existing.get(0) != null)
                ? existing.get(0)
                : new BillItemFinanceDetails();

        bifd.setLineGrossRate(BigDecimal.valueOf(line.getLineGrossRate()));
        bifd.setLineDiscountRate(BigDecimal.valueOf(line.getLineDiscountRate()));
        bifd.setLineNetRate(BigDecimal.valueOf(line.getLineNetRate()));
        bifd.setGrossRate(BigDecimal.valueOf(line.getGrossRate()));
        bifd.setLineGrossTotal(BigDecimal.valueOf(line.getLineGrossTotal()));
        bifd.setLineNetTotal(BigDecimal.valueOf(line.getLineNetTotal()));
        bifd.setGrossTotal(BigDecimal.valueOf(line.getGrossTotal()));
        bifd.setRetailSaleRate(BigDecimal.valueOf(line.getRetailSaleRate()));
        bifd.setRetailSaleRatePerUnit(BigDecimal.valueOf(line.getRetailSaleRatePerUnit()));
        bifd.setWholesaleRate(BigDecimal.valueOf(line.getWholesaleRate()));
        bifd.setWholesaleRatePerUnit(BigDecimal.valueOf(line.getWholesaleRatePerUnit()));
        bifd.setUnitsPerPack(BigDecimal.valueOf(line.getUnitsPerPack()));
        bifd.setQuantity(BigDecimal.valueOf(line.getQuantity()));
        bifd.setFreeQuantity(BigDecimal.valueOf(line.getFreeQuantity()));
        bifd.setQuantityByUnits(BigDecimal.valueOf(line.getQuantityByUnits()));
        bifd.setFreeQuantityByUnits(BigDecimal.valueOf(line.getFreeQuantityByUnits()));
        bifd.setValueAtPurchaseRate(BigDecimal.valueOf(line.getValueAtPurchaseRate()));
        bifd.setValueAtRetailRate(BigDecimal.valueOf(line.getValueAtRetailRate()));
        bifd.setLineCost(BigDecimal.valueOf(line.getLineCost()));
        bifd.setLineCostRate(BigDecimal.valueOf(line.getLineCostRate()));
        bifd.setValueAtCostRate(BigDecimal.valueOf(line.getValueAtCostRate()));
        bifd.setTotalCostRate(BigDecimal.valueOf(line.getTotalCostRate()));
        bifd.setProfitMargin(BigDecimal.valueOf(line.getProfitMargin()));

        if (bifd.getId() == null) {
            bifd.setCreatedAt(new Date());
            em.persist(bifd);
            em.flush();
            em.createNativeQuery("UPDATE " + billItemTable() + " SET BILLITEMFINANCEDETAILS_ID=? WHERE ID=?")
                    .setParameter(1, bifd.getId())
                    .setParameter(2, billItemId)
                    .executeUpdate();
        } else {
            em.merge(bifd);
        }
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public long saveExpenseLine(long billId, GrnLineData expenseLine) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveExpenseLine — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void saveBillFinanceDetails(long billId, BillFinanceDetails source) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFinanceDetails — see lower::lir's module docs");
    }

    public static void copyFinanceDetails(BillFinanceDetails src, BillFinanceDetails dest) {
        if ((src == null) || (dest == null)) {
            return;
        }
        if (src.getNetTotal() != null) {
            dest.setNetTotal(src.getNetTotal());
        }
        if (src.getGrossTotal() != null) {
            dest.setGrossTotal(src.getGrossTotal());
        }
        if (src.getLineNetTotal() != null) {
            dest.setLineNetTotal(src.getLineNetTotal());
        }
        if (src.getLineGrossTotal() != null) {
            dest.setLineGrossTotal(src.getLineGrossTotal());
        }
        if (src.getBillNetTotal() != null) {
            dest.setBillNetTotal(src.getBillNetTotal());
        }
        if (src.getBillGrossTotal() != null) {
            dest.setBillGrossTotal(src.getBillGrossTotal());
        }
        if (src.getTotalCostValue() != null) {
            dest.setTotalCostValue(src.getTotalCostValue());
        }
        if (src.getTotalCostValueFree() != null) {
            dest.setTotalCostValueFree(src.getTotalCostValueFree());
        }
        if (src.getTotalCostValueNonFree() != null) {
            dest.setTotalCostValueNonFree(src.getTotalCostValueNonFree());
        }
        if (src.getTotalPurchaseValue() != null) {
            dest.setTotalPurchaseValue(src.getTotalPurchaseValue());
        }
        if (src.getTotalPurchaseValueFree() != null) {
            dest.setTotalPurchaseValueFree(src.getTotalPurchaseValueFree());
        }
        if (src.getTotalPurchaseValueNonFree() != null) {
            dest.setTotalPurchaseValueNonFree(src.getTotalPurchaseValueNonFree());
        }
        if (src.getTotalRetailSaleValue() != null) {
            dest.setTotalRetailSaleValue(src.getTotalRetailSaleValue());
        }
        if (src.getTotalRetailSaleValueFree() != null) {
            dest.setTotalRetailSaleValueFree(src.getTotalRetailSaleValueFree());
        }
        if (src.getTotalRetailSaleValueNonFree() != null) {
            dest.setTotalRetailSaleValueNonFree(src.getTotalRetailSaleValueNonFree());
        }
        if (src.getTotalWholesaleValue() != null) {
            dest.setTotalWholesaleValue(src.getTotalWholesaleValue());
        }
        if (src.getTotalWholesaleValueFree() != null) {
            dest.setTotalWholesaleValueFree(src.getTotalWholesaleValueFree());
        }
        if (src.getTotalWholesaleValueNonFree() != null) {
            dest.setTotalWholesaleValueNonFree(src.getTotalWholesaleValueNonFree());
        }
        if (src.getTotalOfFreeItemValues() != null) {
            dest.setTotalOfFreeItemValues(src.getTotalOfFreeItemValues());
        }
        if (src.getTotalOfFreeItemValuesFree() != null) {
            dest.setTotalOfFreeItemValuesFree(src.getTotalOfFreeItemValuesFree());
        }
        if (src.getTotalOfFreeItemValuesNonFree() != null) {
            dest.setTotalOfFreeItemValuesNonFree(src.getTotalOfFreeItemValuesNonFree());
        }
        if (src.getTotalQuantity() != null) {
            dest.setTotalQuantity(src.getTotalQuantity());
        }
        if (src.getTotalFreeQuantity() != null) {
            dest.setTotalFreeQuantity(src.getTotalFreeQuantity());
        }
        if (src.getTotalQuantityInAtomicUnitOfMeasurement() != null) {
            dest.setTotalQuantityInAtomicUnitOfMeasurement(src.getTotalQuantityInAtomicUnitOfMeasurement());
        }
        if (src.getTotalFreeQuantityInAtomicUnitOfMeasurement() != null) {
            dest.setTotalFreeQuantityInAtomicUnitOfMeasurement(src.getTotalFreeQuantityInAtomicUnitOfMeasurement());
        }
        if (src.getBillDiscount() != null) {
            dest.setBillDiscount(src.getBillDiscount());
        }
        if (src.getLineDiscount() != null) {
            dest.setLineDiscount(src.getLineDiscount());
        }
        if (src.getTotalDiscount() != null) {
            dest.setTotalDiscount(src.getTotalDiscount());
        }
        if (src.getBillExpense() != null) {
            dest.setBillExpense(src.getBillExpense());
        }
        if (src.getLineExpense() != null) {
            dest.setLineExpense(src.getLineExpense());
        }
        if (src.getTotalExpense() != null) {
            dest.setTotalExpense(src.getTotalExpense());
        }
        if (src.getBillTaxValue() != null) {
            dest.setBillTaxValue(src.getBillTaxValue());
        }
        if (src.getItemTaxValue() != null) {
            dest.setItemTaxValue(src.getItemTaxValue());
        }
        if (src.getTotalTaxValue() != null) {
            dest.setTotalTaxValue(src.getTotalTaxValue());
        }
        if (src.getBillCostValue() != null) {
            dest.setBillCostValue(src.getBillCostValue());
        }
        if (src.getLineCostValue() != null) {
            dest.setLineCostValue(src.getLineCostValue());
        }
        if (src.getBillExpensesConsideredForCosting() != null) {
            dest.setBillExpensesConsideredForCosting(src.getBillExpensesConsideredForCosting());
        }
        if (src.getBillExpensesNotConsideredForCosting() != null) {
            dest.setBillExpensesNotConsideredForCosting(src.getBillExpensesNotConsideredForCosting());
        }
        if (src.getTotalBeforeAdjustmentValue() != null) {
            dest.setTotalBeforeAdjustmentValue(src.getTotalBeforeAdjustmentValue());
        }
        if (src.getTotalAfterAdjustmentValue() != null) {
            dest.setTotalAfterAdjustmentValue(src.getTotalAfterAdjustmentValue());
        }
        if (src.getActualNetValue() != null) {
            dest.setActualNetValue(src.getActualNetValue());
        }
        if (src.getNetValueAdjustment() != null) {
            dest.setNetValueAdjustment(src.getNetValueAdjustment());
        }
        if (src.getTotalBillValue() != null) {
            dest.setTotalBillValue(src.getTotalBillValue());
        }
    }

    // TODO(body: retention_calls_stubbed_member:saveBillFinanceDetails)
    public void saveBillFinanceDetails(long billId, double totalDiscount, double totalExpense, double totalTax) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:saveBillFinanceDetails)
    public void saveBillFinanceDetails(long billId, double totalDiscount, double totalExpense, double totalTax, BigDecimal totalBillValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void finalizeBill(long billId, long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public void retireLine(long billItemId, long retirerId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireLine — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private void evictCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictCache — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void evictLineCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictLineCache — see lower::lir's module docs");
    }

    private String resolveTable(String upperName) {
        Object name = em.createNativeQuery("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES " + "WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ? LIMIT 1").setParameter(1, upperName).getSingleResult();
        return name.toString();
    }

    private String billTable() {
        if (tBill == null) {
            tBill = resolveTable("BILL");
        }
        return tBill;
    }

    private String billItemTable() {
        if (tBillItem == null) {
            tBillItem = resolveTable("BILLITEM");
        }
        return tBillItem;
    }

    private String pharmBillItemTable() {
        if (tPharmBillItem == null) {
            tPharmBillItem = resolveTable("PHARMACEUTICALBILLITEM");
        }
        return tPharmBillItem;
    }

    public static final class SavedLineIds {

        public SavedLineIds(long billItemId, long pharmaceuticalBillItemId) {
            this.billItemId = billItemId;
            this.pharmaceuticalBillItemId = pharmaceuticalBillItemId;
        }
        public final long billItemId;
        public final long pharmaceuticalBillItemId;
    }
}
