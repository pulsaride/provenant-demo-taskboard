package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DirectIssueBatchService implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(DirectIssueBatchService.class.getName());

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    public void batchStockDeduction(List<BillItem> billItems) {
        if (billItems == null || billItems.isEmpty()) {
            return;
        }

        long startTime = System.currentTimeMillis();
        int successCount = 0;

        // Process each item individually to ensure proper stock history creation
        for (BillItem item : billItems) {
            if (item.getPharmaceuticalBillItem() != null &&
                item.getPharmaceuticalBillItem().getStock() != null &&
                item.getBill() != null &&
                item.getBill().getDepartment() != null) {

                Stock stock = item.getPharmaceuticalBillItem().getStock();
                double qty = Math.abs(item.getQty());
                PharmaceuticalBillItem pbi = item.getPharmaceuticalBillItem();

                // CRITICAL: Use PharmacyBean.deductFromStock to ensure stock histories are created
                boolean success = pharmacyBean.deductFromStock(stock, qty, pbi, item.getBill().getDepartment());

                if (!success) {
                    throw new RuntimeException("Failed to deduct stock for item: " +
                        (item.getItem() != null ? item.getItem().getName() : "Unknown") +
                        ". Insufficient stock available.");
                }

                successCount++;
            }
        }

        LOGGER.log(Level.INFO, "batchStockDeduction: {0}/{1} items in {2}ms",
                new Object[]{successCount, billItems.size(), System.currentTimeMillis() - startTime});
    }

    public List<StockDTO> validateBatchStockAvailability(List<BillItem> billItems) {
        if (billItems == null || billItems.isEmpty()) {
            return new ArrayList<>();
        }

        // Collect all stock IDs
        List<Long> stockIds = billItems.stream()
            .filter(bi -> bi.getPharmaceuticalBillItem() != null &&
                         bi.getPharmaceuticalBillItem().getStock() != null)
            .map(bi -> bi.getPharmaceuticalBillItem().getStock().getId())
            .distinct()
            .collect(Collectors.toList());

        if (stockIds.isEmpty()) {
            return new ArrayList<>();
        }

        // Single query to check all stock levels
        return findCurrentStockLevels(stockIds);
    }

    private List<StockDTO> findCurrentStockLevels(List<Long> stockIds) {
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("stockIds", stockIds);
        parameters.put("stockMin", 0.0);
        String sql = ((("SELECT NEW com.divudi.core.data.dto.StockDTO(" + "s.id, s.itemBatch.item.name, s.itemBatch.item.code, s.itemBatch.item.vmp.name, ") + "s.itemBatch.retailsaleRate, s.stock, s.itemBatch.dateOfExpire) ") + "FROM Stock s ") + "WHERE s.id IN :stockIds AND s.stock >= :stockMin";
        return (List<StockDTO>) (stockFacade.findLightsByJpql(sql, parameters, TemporalType.TIMESTAMP, 100));
    }

    public Map<Long, Boolean> validateStockSufficiency(List<BillItem> billItems) {
        Map<Long, Boolean> availabilityMap = new HashMap<>();

        if (billItems == null || billItems.isEmpty()) {
            return availabilityMap;
        }

        // Get current stock levels
        List<StockDTO> currentStocks = validateBatchStockAvailability(billItems);
        Map<Long, Double> stockLevels = new HashMap<>();

        for (StockDTO stockDto : currentStocks) {
            stockLevels.put(stockDto.getId(), stockDto.getStockQty());
        }

        // Calculate required quantities per stock
        Map<Long, Double> requiredQuantities = new HashMap<>();
        for (BillItem item : billItems) {
            if (item.getPharmaceuticalBillItem() != null &&
                item.getPharmaceuticalBillItem().getStock() != null) {

                Long stockId = item.getPharmaceuticalBillItem().getStock().getId();
                Double qty = Math.abs(item.getQty());
                requiredQuantities.merge(stockId, qty, Double::sum);
            }
        }

        // Compare required vs available
        for (Map.Entry<Long, Double> entry : requiredQuantities.entrySet()) {
            Long stockId = entry.getKey();
            Double required = entry.getValue();
            Double available = stockLevels.getOrDefault(stockId, 0.0);

            availabilityMap.put(stockId, available >= required);
        }

        return availabilityMap;
    }

    public boolean validateBillForSettlement(Bill bill) {
        if (bill == null || bill.getBillItems() == null || bill.getBillItems().isEmpty()) {
            return false;
        }

        // Batch validate stock sufficiency
        Map<Long, Boolean> stockSufficiency = validateStockSufficiency(bill.getBillItems());

        // Check if any stock is insufficient
        return stockSufficiency.values().stream().allMatch(Boolean::booleanValue);
    }
}
