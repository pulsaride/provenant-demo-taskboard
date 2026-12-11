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
import java.util.List;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class PurchaseOrderApprovingNativeSqlService {

    @PersistenceContext
    private EntityManager em;

    // TODO(annotation: EJB, ejb_not_mapped)
    private PurchaseOrderRequestNativeSqlService purchaseOrderRequestNativeSqlService;

    private String tBill;

    private String tBillItem;

    private String tPharmBillItem;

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

    // TODO(body: retention_namespace_token)
    private void evictCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictCache — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private void evictLineCache() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for evictLineCache — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public long createApprovedBill(long requestedBillId, long departmentId, long institutionId, long fromDepartmentId, long fromInstitutionId, long createrId, String deptId, String insId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createApprovedBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void updateApprovedBillHeader(long approvedBillId, Long toInstitutionId, PaymentMethod paymentMethod, int creditDuration, boolean consignment, DepartmentType departmentType, String comments, Long editorId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateApprovedBillHeader — see lower::lir's module docs");
    }

    public void updateBillTotals(long billId, double netTotal, double total) {
        purchaseOrderRequestNativeSqlService.updateBillTotals(billId, netTotal, total);
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void approveBill(long approvedBillId, long approveUserId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void linkApprovedBillToRequest(long approvedBillId, long requestedBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for linkApprovedBillToRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictCache)
    public void linkRequestedBillToApproval(long requestedBillId, long approvedBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for linkRequestedBillToApproval — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    public long saveApprovedLine(long approvedBillId, PurchaseOrderRequestLineData line) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveApprovedLine — see lower::lir's module docs");
    }

    private void saveBillItemFinanceDetails(long billItemId, PurchaseOrderRequestLineData line, BigDecimal qty, BigDecimal freeQty, BigDecimal purchaseRate, BigDecimal retailRate, BigDecimal netValue, BigDecimal grossValue, BigDecimal netRate, BigDecimal unitsPerPack, double quantityByUnits, double freeQuantityByUnits) {
        BillItemFinanceDetails bifd;
        if (line.getBillItemId() != null) {
            String jpql = "SELECT bi.billItemFinanceDetails FROM BillItem bi WHERE bi.id = :id";
            List<BillItemFinanceDetails> existing = em.createQuery(jpql, BillItemFinanceDetails.class)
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

    // TODO(body: retention_calls_stubbed_member:evictLineCache)
    @SuppressWarnings(value = "unchecked")
    public int retireZeroQtyApprovedLines(long approvedBillId, long retirerId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireZeroQtyApprovedLines — see lower::lir's module docs");
    }

    public List<PurchaseOrderRequestLineData> loadRequestedLines(long requestedBillId) {
        String jpql = "SELECT NEW com.divudi.core.data.dto.pharmacy.PurchaseOrderRequestLineData("
                + "bi.item.id, "
                + "bi.billItemFinanceDetails.quantity, "
                + "bi.billItemFinanceDetails.freeQuantity, "
                + "bi.billItemFinanceDetails.lineGrossRate, "
                + "bi.billItemFinanceDetails.retailSaleRate, "
                + "bi.billItemFinanceDetails.unitsPerPack, "
                + "bi.searialNo) "
                + "FROM PharmaceuticalBillItem p JOIN p.billItem bi "
                + "WHERE bi.bill.id = :billId AND bi.retired = false "
                + "ORDER BY bi.searialNo";
        return em.createQuery(jpql, PurchaseOrderRequestLineData.class)
                .setParameter("billId", requestedBillId)
                .getResultList();
    }
}
