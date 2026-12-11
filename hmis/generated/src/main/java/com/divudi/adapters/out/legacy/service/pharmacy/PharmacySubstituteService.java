package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.logging.Logger;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class PharmacySubstituteService {

    private static final Logger LOGGER = Logger.getLogger(PharmacySubstituteService.class.getName());

    @PersistenceContext
    private EntityManager em;

    // TODO(annotation: EJB, ejb_not_mapped)
    private PharmacyBean pharmacyBean;

    // TODO(annotation: EJB, ejb_not_mapped)
    private StockFacade stockFacade;

    // TODO(annotation: EJB, ejb_not_mapped)
    private ItemBatchFacade itemBatchFacade;

    private String tStock;

    private String tItemBatch;

    private String tItem;

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<StockDTO> findSubstituteStocks(Item item, Department department, double requiredQty) {
        return findSubstituteStocks(item, department, requiredQty, false);
    }

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<StockDTO> findAlternativeBrandStocks(Item item, Department department, double requiredQty) {
        return findSubstituteStocks(item, department, requiredQty, true);
    }

    // TODO(body: retention_namespace_token)
    private List<StockDTO> findSubstituteStocks(Item item, Department department, double requiredQty, boolean excludeSelectedItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findSubstituteStocks — see lower::lir's module docs");
    }

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public boolean swapStockIntoBillItem(BillItem billItem, StockDTO selected) {
        if (billItem == null || selected == null || selected.getStockId() == null) {
            return false;
        }
        Stock substituteStock = stockFacade.findWithItemBatch(selected.getStockId());
        if (substituteStock == null || substituteStock.getItemBatch() == null) {
            return false;
        }
        ItemBatch itemBatch = substituteStock.getItemBatch();

        // Use the raw cost rate carried by the DTO from the native lookup
        // (ib.costRate read directly, already coalesced to 0.0 when null).
        // Do NOT call itemBatch.getCostRate() here: that getter derives and
        // ASSIGNS costRate = purcahseRate when costRate is null, which dirties
        // the managed ItemBatch (writes back to the entity / triggers an UPDATE)
        // and returns purchaseRate rather than 0.0. Reading the DTO keeps this
        // swap non-mutating on the batch row.
        Double rawCost = selected.getCostRate();
        double costRate = rawCost == null ? 0d : rawCost;

        billItem.setItem(itemBatch.getItem());

        PharmaceuticalBillItem phItem = billItem.getPharmaceuticalBillItem();
        if (phItem == null) {
            phItem = new PharmaceuticalBillItem();
            phItem.setBillItem(billItem);
            billItem.setPharmaceuticalBillItem(phItem);
        }

        phItem.setStock(substituteStock);
        phItem.setItemBatch(itemBatch);
        phItem.setDoe(itemBatch.getDateOfExpire());
        // Do NOT "fix" the intentional typo purcahseRate (DB compatibility).
        phItem.setPurchaseRate(itemBatch.getPurcahseRate());
        phItem.setRetailRateInUnit(itemBatch.getRetailsaleRate());
        phItem.setPurchaseRatePack(itemBatch.getPurcahseRate());
        phItem.setRetailRatePack(itemBatch.getRetailsaleRate());
        phItem.setCostRate(costRate);
        phItem.setCostRatePack(costRate);

        BillItemFinanceDetails financeDetails = billItem.getBillItemFinanceDetails();
        if (financeDetails != null) {
            // Retail sale line value is at the retail (sale) rate.
            BigDecimal saleRate = BigDecimal.valueOf(itemBatch.getRetailsaleRate());
            financeDetails.setLineGrossRate(saleRate);
            financeDetails.setLineNetRate(saleRate);
            financeDetails.setLineCostRate(BigDecimal.valueOf(costRate));
            financeDetails.setRetailSaleRate(saleRate);

            // getBillItemFinanceDetails() lazily creates a fresh details object
            // with a null quantity, so fall back to the bill-item quantity (not
            // 1) to value multi-quantity substitute lines correctly.
            BigDecimal qty = financeDetails.getQuantity();
            if (qty == null) {
                double billQty = billItem.getQty() == null ? 0d : Math.abs(billItem.getQty());
                qty = BigDecimal.valueOf(billQty);
                financeDetails.setQuantity(qty);
                financeDetails.setTotalQuantity(qty);
            }
            financeDetails.setValueAtCostRate(BigDecimal.valueOf(costRate).multiply(qty));
            financeDetails.setValueAtPurchaseRate(BigDecimal.valueOf(itemBatch.getPurcahseRate()).multiply(qty));
            financeDetails.setValueAtRetailRate(saleRate.multiply(qty));
        }
        return true;
    }

    private String resolveTable(String upperName) {
        Object name = em.createNativeQuery("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES " + "WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ?1 LIMIT 1").setParameter(1, upperName).getSingleResult();
        return name.toString();
    }

    private String stockTable() {
        if (tStock == null) {
            tStock = resolveTable("STOCK");
        }
        return tStock;
    }

    private String itemBatchTable() {
        if (tItemBatch == null) {
            tItemBatch = resolveTable("ITEMBATCH");
        }
        return tItemBatch;
    }

    private String itemTable() {
        if (tItem == null) {
            tItem = resolveTable("ITEM");
        }
        return tItem;
    }

    private static Long toLong(Object o) {
        return o == null ? null : ((Number) o).longValue();
    }

    private static Double toDouble(Object o) {
        return o == null ? 0.0 : ((Number) o).doubleValue();
    }

    private static Date toDate(Object o) {
        if (o == null) {
            return null;
        }
        if (o instanceof java.sql.Timestamp) {
            return new Date(((java.sql.Timestamp) o).getTime());
        }
        if (o instanceof java.sql.Date) {
            return new Date(((java.sql.Date) o).getTime());
        }
        if (o instanceof Date) {
            return (Date) o;
        }
        if (o instanceof java.time.LocalDateTime) {
            return Date.from(((java.time.LocalDateTime) o)
                    .atZone(java.time.ZoneId.systemDefault()).toInstant());
        }
        if (o instanceof java.time.LocalDate) {
            return Date.from(((java.time.LocalDate) o)
                    .atStartOfDay(java.time.ZoneId.systemDefault()).toInstant());
        }
        return null;
    }
}
