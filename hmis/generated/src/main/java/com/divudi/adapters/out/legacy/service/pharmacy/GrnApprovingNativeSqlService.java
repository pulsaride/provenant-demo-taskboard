package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.domain.core.data.dto.StockAggregateResult;
import com.divudi.domain.core.data.dto.pharmacy.GrnApproveLineData;
import com.divudi.adapters.out.legacy.core.data.dto.pharmacy.GrnApproveRequest;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.StockHistory;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class GrnApprovingNativeSqlService {

    @PersistenceContext
    private EntityManager em;

    // TODO(annotation: EJB, ejb_not_mapped)
    private GrnCostingNativeSqlService grnCostingNativeSqlService;

    private String tBill;

    private String tBillItem;

    private String tPharmBillItem;

    private String tStock;

    private String tStockHistory;

    private String tDepartment;

    private String tItemBatch;

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void approveGrn(GrnApproveRequest request) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveGrn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:decrementPoRemainingQty)
    private void approveLine(GrnApproveRequest request, GrnApproveLineData line) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveLine — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    private void updateApprovedLine(GrnApproveLineData line) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateApprovedLine — see lower::lir's module docs");
    }

    private void mergeBillItemFinanceDetails(GrnApproveLineData line) {
        if (line.getBillItemFinanceDetailsId() == null) {
            return;
        }
        BillItemFinanceDetails bifd = em.find(BillItemFinanceDetails.class, line.getBillItemFinanceDetailsId());
        if (bifd == null) {
            return;
        }
        bifd.setLineGrossRate(BigDecimal.valueOf(line.getLineGrossRate()));
        bifd.setLineDiscountRate(BigDecimal.valueOf(line.getLineDiscountRate()));
        bifd.setLineNetRate(BigDecimal.valueOf(line.getLineNetRate()));
        bifd.setGrossRate(BigDecimal.valueOf(line.getGrossRate()));
        bifd.setLineGrossTotal(BigDecimal.valueOf(line.getLineGrossTotal()));
        bifd.setLineNetTotal(BigDecimal.valueOf(line.getLineNetTotal()));
        bifd.setGrossTotal(BigDecimal.valueOf(line.getGrossTotal()));
        bifd.setPurchaseRate(BigDecimal.valueOf(line.getLineNetRate()));
        bifd.setPurchaseRatePerUnit(BigDecimal.valueOf(line.getPurchaseRatePerUnit()));
        bifd.setValueAtPurchaseRate(BigDecimal.valueOf(line.getValueAtPurchaseRate()));
        bifd.setValueAtRetailRate(BigDecimal.valueOf(line.getValueAtRetailRate()));
        bifd.setLineCost(BigDecimal.valueOf(line.getLineCost()));
        bifd.setLineCostRate(BigDecimal.valueOf(line.getLineCostRate()));
        bifd.setValueAtCostRate(BigDecimal.valueOf(line.getValueAtCostRate()));
        bifd.setTotalCostRate(BigDecimal.valueOf(line.getTotalCostRate()));
        em.merge(bifd);
    }

    private long findOrCreateItemBatch(GrnApproveLineData line, Item amp) {
        String jpql = "SELECT p FROM ItemBatch p "
                + "WHERE p.retired = false "
                + "AND p.item = :itm "
                + "AND p.dateOfExpire = :doe "
                + "AND p.retailsaleRate = :ret "
                + "AND p.costRate = :cr "
                + "AND p.purcahseRate = :pur";

        List<ItemBatch> found = em.createQuery(jpql, ItemBatch.class)
                .setParameter("itm", amp)
                .setParameter("doe", line.getExpiryDate())
                .setParameter("ret", line.getRetailRatePerUnit())
                .setParameter("cr", line.getCostRatePerUnit())
                .setParameter("pur", line.getPurchaseRatePerUnit())
                .setMaxResults(1)
                .getResultList();

        ItemBatch itemBatch = (found != null && !found.isEmpty()) ? found.get(0) : null;

        if (itemBatch == null) {
            itemBatch = new ItemBatch();
            itemBatch.setItem(amp);
            itemBatch.setDateOfExpire(line.getExpiryDate());
            itemBatch.setBatchNo(line.getBatchNo());
            itemBatch.setPurcahseRate(line.getPurchaseRatePerUnit());
            itemBatch.setRetailsaleRate(line.getRetailRatePerUnit());
            itemBatch.setWholesaleRate(line.getWholesaleRatePerUnit());
            itemBatch.setCostRate(line.getCostRatePerUnit());
            if (line.getBillItemId() != null) {
                itemBatch.setLastPurchaseBillItem(em.getReference(BillItem.class, line.getBillItemId()));
            }
            // make/modal (Category/model) intentionally not set -- GrnApproveLineData
            // carries no make/model fields and these are cosmetic tracking-only
            // columns with no effect on stock/costing correctness. Flagged in the
            // task report as a minor parity gap versus legacy.
            em.persist(itemBatch);
            em.flush();
        } else {
            itemBatch.setWholesaleRate(line.getWholesaleRatePerUnit());
            em.merge(itemBatch);
        }
        return itemBatch.getId();
    }

    private long findOrCreateDeptStock(long deptId, long itemBatchId, double addQty) {
        @SuppressWarnings("unchecked")
        List<Object> found = em.createNativeQuery(
                "SELECT ID FROM " + stockTable()
                + " WHERE department_ID=? AND itemBatch_ID=?"
                + " AND (retired IS NULL OR retired=0) LIMIT 1")
                .setParameter(1, deptId)
                .setParameter(2, itemBatchId)
                .getResultList();

        if (!found.isEmpty()) {
            long stockId = ((Number) found.get(0)).longValue();
            em.createNativeQuery("UPDATE " + stockTable() + " SET stock=stock+? WHERE ID=?")
                    .setParameter(1, addQty)
                    .setParameter(2, stockId)
                    .executeUpdate();
            return stockId;
        } else {
            em.createNativeQuery(
                "INSERT INTO " + stockTable()
                + " (department_ID, itemBatch_ID, stock, retired)"
                + " VALUES (?,?,?,0)")
                .setParameter(1, deptId)
                .setParameter(2, itemBatchId)
                .setParameter(3, addQty)
                .executeUpdate();
            return ((Number) em.createNativeQuery("SELECT LAST_INSERT_ID()").getSingleResult()).longValue();
        }
    }

    private double fetchStockQty(long stockId) {
        Object result = em.createNativeQuery(
                "SELECT stock FROM " + stockTable() + " WHERE ID=?")
                .setParameter(1, stockId)
                .getSingleResult();
        return result == null ? 0.0 : ((Number) result).doubleValue();
    }

    private void updatePharmaceuticalBillItemStockLink(Long pbiId, long stockId, long itemBatchId) {
        em.createNativeQuery(
                "UPDATE " + pharmBillItemTable() + " SET stock_ID=?, itemBatch_ID=? WHERE ID=?")
                .setParameter(1, stockId)
                .setParameter(2, itemBatchId)
                .setParameter(3, pbiId)
                .executeUpdate();
    }

    private StockAggregateResult computeAggregates(long ampItemId, long itemBatchId, long departmentId, long institutionId, double postAddStockQty, double retailRate, double purchaseRate, double costRate) {
        StockAggregateResult r = new StockAggregateResult();
        r.setStockQty(postAddStockQty);

        String batchSql =
                "SELECT"
                + "  SUM(CASE WHEN d.institution_ID = ? THEN s.stock ELSE 0 END) AS instBatchQty,"
                + "  SUM(s.stock) AS totalBatchQty"
                + " FROM " + stockTable() + " s"
                + " JOIN " + departmentTable() + " d ON s.department_ID = d.ID"
                + " WHERE s.itemBatch_ID = ?";

        Object[] batchRow = (Object[]) em.createNativeQuery(batchSql)
                .setParameter(1, institutionId)
                .setParameter(2, itemBatchId)
                .getSingleResult();

        double instBatchQty = batchRow[0] == null ? 0.0 : ((Number) batchRow[0]).doubleValue();
        double totalBatchQty = batchRow[1] == null ? 0.0 : ((Number) batchRow[1]).doubleValue();

        r.setInstitutionBatchQty(instBatchQty);
        r.setTotalBatchQty(totalBatchQty);
        r.setInstitutionBatchStockValueAtPurchaseRate(instBatchQty * purchaseRate);
        r.setTotalBatchStockValueAtPurchaseRate(totalBatchQty * purchaseRate);
        r.setInstitutionBatchStockValueAtSaleRate(instBatchQty * retailRate);
        r.setTotalBatchStockValueAtSaleRate(totalBatchQty * retailRate);
        r.setInstitutionBatchStockValueAtCostRate(instBatchQty * costRate);
        r.setTotalBatchStockValueAtCostRate(totalBatchQty * costRate);

        String itemSql =
                "SELECT"
                + "  SUM(CASE WHEN s.department_ID = ? THEN s.stock ELSE 0 END) AS deptItemQty,"
                + "  SUM(CASE WHEN d.institution_ID = ? THEN s.stock ELSE 0 END) AS instItemQty,"
                + "  SUM(s.stock) AS totalItemQty,"
                + "  SUM(CASE WHEN s.department_ID = ? THEN COALESCE(ib.purcahseRate,0)*s.stock ELSE 0 END) AS deptItemPurchVal,"
                + "  SUM(CASE WHEN d.institution_ID = ? THEN COALESCE(ib.purcahseRate,0)*s.stock ELSE 0 END) AS instItemPurchVal,"
                + "  SUM(COALESCE(ib.purcahseRate,0)*s.stock) AS totalItemPurchVal,"
                + "  SUM(CASE WHEN s.department_ID = ? THEN COALESCE(ib.costRate,0)*s.stock ELSE 0 END) AS deptItemCostVal,"
                + "  SUM(CASE WHEN d.institution_ID = ? THEN COALESCE(ib.costRate,0)*s.stock ELSE 0 END) AS instItemCostVal,"
                + "  SUM(COALESCE(ib.costRate,0)*s.stock) AS totalItemCostVal,"
                + "  SUM(CASE WHEN s.department_ID = ? THEN COALESCE(ib.retailsaleRate,0)*s.stock ELSE 0 END) AS deptItemRetailVal,"
                + "  SUM(CASE WHEN d.institution_ID = ? THEN COALESCE(ib.retailsaleRate,0)*s.stock ELSE 0 END) AS instItemRetailVal,"
                + "  SUM(COALESCE(ib.retailsaleRate,0)*s.stock) AS totalItemRetailVal"
                + " FROM " + stockTable() + " s"
                + " JOIN " + itemBatchTable() + " ib ON s.itemBatch_ID = ib.ID"
                + " JOIN " + departmentTable() + " d ON s.department_ID = d.ID"
                + " WHERE ib.item_ID = ?";

        Object[] itemRow = (Object[]) em.createNativeQuery(itemSql)
                .setParameter(1, departmentId)
                .setParameter(2, institutionId)
                .setParameter(3, departmentId)
                .setParameter(4, institutionId)
                .setParameter(5, departmentId)
                .setParameter(6, institutionId)
                .setParameter(7, departmentId)
                .setParameter(8, institutionId)
                .setParameter(9, ampItemId)
                .getSingleResult();

        r.setDepartmentItemStock(toDouble(itemRow[0]));
        r.setInstitutionItemStock(toDouble(itemRow[1]));
        r.setTotalItemStock(toDouble(itemRow[2]));
        r.setItemStockValueAtPurchaseRate(toDouble(itemRow[3]));
        r.setInstitutionItemStockValueAtPurchaseRate(toDouble(itemRow[4]));
        r.setTotalItemStockValueAtPurchaseRate(toDouble(itemRow[5]));
        r.setItemStockValueAtCostRate(toDouble(itemRow[6]));
        r.setInstitutionItemStockValueAtCostRate(toDouble(itemRow[7]));
        r.setTotalItemStockValueAtCostRate(toDouble(itemRow[8]));
        r.setItemStockValueAtSaleRate(toDouble(itemRow[9]));
        r.setInstitutionItemStockValueAtSaleRate(toDouble(itemRow[10]));
        r.setTotalItemStockValueAtSaleRate(toDouble(itemRow[11]));

        return r;
    }

    private void insertStockHistory(Long pbId, GrnApproveLineData line, StockAggregateResult agg, long ampItemId, long itemBatchId, long departmentId, long institutionId) {
        Date now = new Date();
        Calendar cal = Calendar.getInstance();

        double retailRate = line.getRetailRatePerUnit();
        double purchaseRate = line.getPurchaseRatePerUnit();
        double costRate = line.getCostRatePerUnit();
        double wholesaleRate = line.getWholesaleRatePerUnit();

        em.createNativeQuery(
                "INSERT INTO " + stockHistoryTable()
                + " (pbItem_ID, itemBatch_ID, institution_ID, department_ID, item_ID,"
                + " retailRate, wholesaleRate, purchaseRate, costRate,"
                + " stockAt, fromDate, createdAt,"
                + " stockQty, instituionBatchQty, totalBatchQty,"
                + " itemStock, institutionItemStock, totalItemStock,"
                + " stockSaleValue, stockPurchaseValue, stockCostValue,"
                + " institutionBatchStockValueAtSaleRate, totalBatchStockValueAtSaleRate,"
                + " institutionBatchStockValueAtPurchaseRate, totalBatchStockValueAtPurchaseRate,"
                + " institutionBatchStockValueAtCostRate, totalBatchStockValueAtCostRate,"
                + " itemStockValueAtSaleRate, institutionItemStockValueAtSaleRate, totalItemStockValueAtSaleRate,"
                + " itemStockValueAtPurchaseRate, institutionItemStockValueAtPurchaseRate, totalItemStockValueAtPurchaseRate,"
                + " itemStockValueAtCostRate, institutionItemStockValueAtCostRate, totalItemStockValueAtCostRate,"
                + " hxYear, hxMonth, hxDate, hxWeek,"
                + " historyType, retired)"
                + " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0)")
                .setParameter(1, pbId)
                .setParameter(2, itemBatchId)
                .setParameter(3, institutionId)
                .setParameter(4, departmentId)
                .setParameter(5, ampItemId)
                .setParameter(6, retailRate)
                .setParameter(7, wholesaleRate)
                .setParameter(8, purchaseRate)
                .setParameter(9, costRate)
                .setParameter(10, new java.sql.Date(now.getTime()))
                .setParameter(11, new Timestamp(now.getTime()))
                .setParameter(12, new Timestamp(now.getTime()))
                .setParameter(13, agg.getStockQty())
                .setParameter(14, agg.getInstitutionBatchQty())
                .setParameter(15, agg.getTotalBatchQty())
                .setParameter(16, agg.getDepartmentItemStock())
                .setParameter(17, agg.getInstitutionItemStock())
                .setParameter(18, agg.getTotalItemStock())
                .setParameter(19, agg.getStockQty() * retailRate)
                .setParameter(20, agg.getStockQty() * purchaseRate)
                .setParameter(21, agg.getStockQty() * costRate)
                .setParameter(22, agg.getInstitutionBatchStockValueAtSaleRate())
                .setParameter(23, agg.getTotalBatchStockValueAtSaleRate())
                .setParameter(24, agg.getInstitutionBatchStockValueAtPurchaseRate())
                .setParameter(25, agg.getTotalBatchStockValueAtPurchaseRate())
                .setParameter(26, agg.getInstitutionBatchStockValueAtCostRate())
                .setParameter(27, agg.getTotalBatchStockValueAtCostRate())
                .setParameter(28, agg.getItemStockValueAtSaleRate())
                .setParameter(29, agg.getInstitutionItemStockValueAtSaleRate())
                .setParameter(30, agg.getTotalItemStockValueAtSaleRate())
                .setParameter(31, agg.getItemStockValueAtPurchaseRate())
                .setParameter(32, agg.getInstitutionItemStockValueAtPurchaseRate())
                .setParameter(33, agg.getTotalItemStockValueAtPurchaseRate())
                .setParameter(34, agg.getItemStockValueAtCostRate())
                .setParameter(35, agg.getInstitutionItemStockValueAtCostRate())
                .setParameter(36, agg.getTotalItemStockValueAtCostRate())
                .setParameter(37, cal.get(Calendar.YEAR))
                .setParameter(38, cal.get(Calendar.MONTH))
                .setParameter(39, cal.get(Calendar.DATE))
                .setParameter(40, cal.get(Calendar.WEEK_OF_YEAR))
                .setParameter(41, HistoryType.GoodReceive.toString())
                .executeUpdate();
    }

    private static double toDouble(Object o) {
        return o == null ? 0.0 : ((Number) o).doubleValue();
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    private void decrementPoRemainingQty(long poBillItemId, double qty, double freeQty) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for decrementPoRemainingQty — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void updateBillNumbers(long billId, String deptId, String insId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillNumbers — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void approveBillHeader(long billId, long editorId, long approveUserId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveBillHeader — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void updateBalance(long billId, double balanceValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBalance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void markPurchaseOrderFullyIssued(long poBillId, long userId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markPurchaseOrderFullyIssued — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void retireOrphanPreBills(long poBillId, long currentGrnBillId, long retirerId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireOrphanPreBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    private void insertPayment(GrnApproveRequest request) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for insertPayment — see lower::lir's module docs");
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

    private String stockTable() {
        if (tStock == null) {
            tStock = resolveTable("STOCK");
        }
        return tStock;
    }

    private String stockHistoryTable() {
        if (tStockHistory == null) {
            tStockHistory = resolveTable("STOCKHISTORY");
        }
        return tStockHistory;
    }

    private String itemBatchTable() {
        if (tItemBatch == null) {
            tItemBatch = resolveTable("ITEMBATCH");
        }
        return tItemBatch;
    }

    private String departmentTable() {
        if (tDepartment == null) {
            tDepartment = resolveTable("DEPARTMENT");
        }
        return tDepartment;
    }
}
