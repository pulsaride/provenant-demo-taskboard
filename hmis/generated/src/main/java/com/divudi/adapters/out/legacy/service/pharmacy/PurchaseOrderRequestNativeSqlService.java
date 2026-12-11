package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.pharmacy.PurchaseOrderRequestLineData;
import com.divudi.core.entity.BillItemFinanceDetails;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class PurchaseOrderRequestNativeSqlService {

    @PersistenceContext
    private EntityManager em;

    private String tBill;

    private String tBillItem;

    private String tPharmBillItem;

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public long createDraftBill(long departmentId, long institutionId, long createrId, String deptId, String insId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDraftBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateDraftBillHeader(long billId, Long toInstitutionId, PaymentMethod paymentMethod, int creditDuration, boolean consignment, DepartmentType departmentType, String comments, Long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDraftBillHeader — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateBillTotals(long billId, double netTotal, double total) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public void updateBillItemSerialNo(long billItemId, int serialNo) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillItemSerialNo — see lower::lir's module docs");
    }

    public boolean isBillChecked(long billId) {
        Object result = em.createNativeQuery(
            "SELECT checked FROM " + billTable() + " WHERE ID=?")
            .setParameter(1, billId)
            .getSingleResult();
        if (result instanceof Boolean) return (Boolean) result;
        if (result instanceof Number) return ((Number) result).intValue() != 0;
        return false;
    }

    // TODO(body: retention_namespace_token)
    private void evictCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictCache — see lower::lir's module docs");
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

    public LineValues computeLineValues(PurchaseOrderRequestLineData line) {
        BigDecimal qty = line.getQuantity() != null ? line.getQuantity() : BigDecimal.ZERO;
        BigDecimal freeQty = line.getFreeQuantity() != null ? line.getFreeQuantity() : BigDecimal.ZERO;
        BigDecimal purchaseRate = line.getPurchaseRate() != null ? line.getPurchaseRate() : BigDecimal.ZERO;
        BigDecimal retailRate = line.getRetailRate() != null ? line.getRetailRate() : BigDecimal.ZERO;
        BigDecimal unitsPerPack = (line.getUnitsPerPack() != null && line.getUnitsPerPack().doubleValue() > 0)
                ? line.getUnitsPerPack() : BigDecimal.ONE;

        BigDecimal grossValue = purchaseRate.multiply(qty);
        BigDecimal netValue = grossValue;
        BigDecimal purchaseValue = purchaseRate.multiply(qty.add(freeQty));
        BigDecimal retailValue = retailRate.multiply(qty.add(freeQty));
        BigDecimal netRate = qty.doubleValue() > 0
                ? netValue.divide(qty, 2, java.math.RoundingMode.HALF_UP) : BigDecimal.ZERO;

        double pbiQty = line.isAmpp() ? qty.doubleValue() * unitsPerPack.doubleValue() : qty.doubleValue();
        double pbiFreeQty = line.isAmpp() ? freeQty.doubleValue() * unitsPerPack.doubleValue() : freeQty.doubleValue();
        double pbiPurchaseRate = line.isAmpp() ? purchaseRate.doubleValue() / unitsPerPack.doubleValue() : purchaseRate.doubleValue();
        double pbiRetailRate = line.isAmpp() ? retailRate.doubleValue() / unitsPerPack.doubleValue() : retailRate.doubleValue();

        return new LineValues(qty, freeQty, purchaseRate, retailRate, unitsPerPack, grossValue, netValue,
                purchaseValue, retailValue, netRate, pbiQty, pbiFreeQty, pbiPurchaseRate, pbiRetailRate);
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public long saveLine(long billId, PurchaseOrderRequestLineData line) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveLine — see lower::lir's module docs");
    }

    private void saveBillItemFinanceDetails(long billItemId, PurchaseOrderRequestLineData line, BigDecimal qty, BigDecimal freeQty, BigDecimal purchaseRate, BigDecimal retailRate, BigDecimal netValue, BigDecimal grossValue, BigDecimal netRate, BigDecimal unitsPerPack, double quantityByUnits, double freeQuantityByUnits) {
        BillItemFinanceDetails bifd;
        if (line.getBillItemId() != null) {
            String jpql = "SELECT bi.billItemFinanceDetails FROM BillItem bi WHERE bi.id = :id";
            java.util.List<BillItemFinanceDetails> existing = em.createQuery(jpql, BillItemFinanceDetails.class)
                    .setParameter("id", billItemId)
                    .getResultList();
            bifd = (existing != null && !existing.isEmpty() && existing.get(0) != null) ? existing.get(0) : new BillItemFinanceDetails();
        } else {
            bifd = new BillItemFinanceDetails();
        }

        bifd.setLineNetRate(purchaseRate);
        bifd.setLineGrossRate(purchaseRate);
        bifd.setGrossRate(purchaseRate);
        bifd.setLineNetTotal(netValue);
        bifd.setLineGrossTotal(grossValue);
        bifd.setGrossTotal(grossValue);
        bifd.setQuantity(qty);
        bifd.setFreeQuantity(freeQty);
        bifd.setQuantityByUnits(BigDecimal.valueOf(quantityByUnits));
        bifd.setFreeQuantityByUnits(BigDecimal.valueOf(freeQuantityByUnits));
        bifd.setRetailSaleRate(retailRate);
        bifd.setUnitsPerPack(unitsPerPack);
        bifd.setValueAtPurchaseRate(purchaseRate.multiply(qty.add(freeQty)));
        bifd.setValueAtRetailRate(retailRate.multiply(qty.add(freeQty)));
        bifd.setLineCost(BigDecimal.ZERO);
        bifd.setLineCostRate(BigDecimal.ZERO);
        bifd.setValueAtCostRate(BigDecimal.ZERO);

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

    // TODO(body: retention_namespace_token)
    private void evictLineCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictLineCache — see lower::lir's module docs");
    }

    public boolean isZeroQtyLine(double qty, double freeQty) {
        return (qty + freeQty) <= 0;
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void finalizeBill(long billId, long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:finalizeBill)
    public int finalizeAndRetireZeroQtyLines(long billId, long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeAndRetireZeroQtyLines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    @SuppressWarnings(value = "unchecked")
    public int retireZeroQtyLines(long billId, long retirerId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireZeroQtyLines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public void retireLine(long billItemId, long retirerId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireLine — see lower::lir's module docs");
    }

    public static final class LineValues {

        LineValues(BigDecimal qty, BigDecimal freeQty, BigDecimal purchaseRate, BigDecimal retailRate, BigDecimal unitsPerPack, BigDecimal grossValue, BigDecimal netValue, BigDecimal purchaseValue, BigDecimal retailValue, BigDecimal netRate, double pbiQty, double pbiFreeQty, double pbiPurchaseRate, double pbiRetailRate) {
            this.qty = qty;
            this.freeQty = freeQty;
            this.purchaseRate = purchaseRate;
            this.retailRate = retailRate;
            this.unitsPerPack = unitsPerPack;
            this.grossValue = grossValue;
            this.netValue = netValue;
            this.purchaseValue = purchaseValue;
            this.retailValue = retailValue;
            this.netRate = netRate;
            this.pbiQty = pbiQty;
            this.pbiFreeQty = pbiFreeQty;
            this.pbiPurchaseRate = pbiPurchaseRate;
            this.pbiRetailRate = pbiRetailRate;
        }
        final BigDecimal qty;
        final BigDecimal freeQty;
        final BigDecimal purchaseRate;
        final BigDecimal retailRate;
        final BigDecimal unitsPerPack;
        final BigDecimal grossValue;
        final BigDecimal netValue;
        final BigDecimal purchaseValue;
        final BigDecimal retailValue;
        final BigDecimal netRate;
        final double pbiQty;
        final double pbiFreeQty;
        final double pbiPurchaseRate;
        final double pbiRetailRate;
    }
}
