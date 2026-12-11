package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.dto.StockAggregateResult;
import com.divudi.domain.core.data.dto.TransferIssueItemPrintDto;
import com.divudi.domain.core.data.dto.TransferIssueItemRowDto;
import com.divudi.domain.core.data.dto.TransferIssuePrintDto;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.StockHistory;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class TransferIssueNativeSqlService {

    private static final Logger LOGGER = Logger.getLogger(TransferIssueNativeSqlService.class.getName());

    @PersistenceContext
    private EntityManager em;

    private volatile String tStockHistory = null;

    private volatile String tStock = null;

    private volatile String tItemBatch = null;

    private volatile String tDepartment = null;

    private volatile String tBill = null;

    private volatile String tBillItem = null;

    private volatile String tPharmBillItem = null;

    private volatile String tItem = null;

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<TransferIssueItemRowDto> loadRequestedItemsForIssue(long requestedBillId, long departmentId, boolean byPurchaseRate, boolean byCostRate) {
        // Query 1: requested bill items
        // Note: issuedPhamaceuticalItemQty is @Transient (never stored in DB) — derive
        // alreadyIssuedQty from qty - remainingQty instead.
        String sql1 = "SELECT"
                + " bi.ID AS reqBillItemId,"
                + " bi.qty AS requestedQty,"
                + " (bi.qty - COALESCE(bi.remainingQty, bi.qty)) AS alreadyIssuedQty,"
                + " COALESCE(bi.remainingQty, bi.qty) AS remainingQty,"
                + " COALESCE(bi.searialNo, 0) AS searialNo,"
                + " i.ID AS itemId,"
                + " i.name AS itemName,"
                + " COALESCE(i.code, '') AS itemCode,"
                + " i.DTYPE AS itemDtype,"
                + " CASE WHEN i.DTYPE = 'Ampp' THEN COALESCE(i.dblValue, 1.0) ELSE 1.0 END AS packSize,"
                + " CASE WHEN i.DTYPE = 'Ampp' THEN COALESCE(i.amp_ID, i.ID) ELSE i.ID END AS ampItemId,"
                + " i.departmentType AS departmentType"
                + " FROM " + billItemTable() + " bi"
                + " JOIN " + itemTable() + " i ON i.ID = bi.item_ID"
                + " WHERE bi.bill_ID = ? AND (bi.retired IS NULL OR bi.retired = 0)"
                + " ORDER BY bi.searialNo";

        @SuppressWarnings("unchecked")
        List<Object[]> reqRows = em.createNativeQuery(sql1)
                .setParameter(1, requestedBillId)
                .getResultList();

        if (reqRows == null || reqRows.isEmpty()) {
            return Collections.emptyList();
        }

        // Collect unique amp item IDs (skipping Vmpp) and unique Vmp IDs whose brand
        // Amps need to be resolved (stock is only ever recorded against the brand).
        List<Long> ampItemIds = new ArrayList<>();
        List<Long> vmpIdsNeedingBrands = new ArrayList<>();
        for (Object[] row : reqRows) {
            String dtype = row[8] == null ? "" : row[8].toString();
            if ("Vmpp".equals(dtype)) {
                continue;
            }
            if ("Vmp".equals(dtype)) {
                long vmpId = ((Number) row[5]).longValue();
                if (!vmpIdsNeedingBrands.contains(vmpId)) {
                    vmpIdsNeedingBrands.add(vmpId);
                }
                continue;
            }
            long ampItemId = ((Number) row[10]).longValue();
            if (!ampItemIds.contains(ampItemId)) {
                ampItemIds.add(ampItemId);
            }
        }

        // Resolve each requested Vmp to its brand Amps: ampId -> {ampId, vmpId, name, code}
        Map<Long, List<Object[]>> brandAmpsOfVmp = new LinkedHashMap<>();
        Map<Long, Object[]> brandInfoByAmpId = new LinkedHashMap<>();
        if (!vmpIdsNeedingBrands.isEmpty()) {
            StringBuilder vmpInClause = new StringBuilder();
            for (int i = 0; i < vmpIdsNeedingBrands.size(); i++) {
                if (i > 0) vmpInClause.append(',');
                vmpInClause.append(vmpIdsNeedingBrands.get(i));
            }
            String sqlBrandAmps = "SELECT ID, VMP_ID, NAME, COALESCE(CODE, '')"
                    + " FROM " + itemTable()
                    + " WHERE DTYPE = 'Amp' AND VMP_ID IN (" + vmpInClause + ")"
                    + " AND (RETIRED IS NULL OR RETIRED = 0)";
            @SuppressWarnings("unchecked")
            List<Object[]> brandRows = em.createNativeQuery(sqlBrandAmps).getResultList();
            if (brandRows != null) {
                for (Object[] bRow : brandRows) {
                    long brandAmpId = ((Number) bRow[0]).longValue();
                    long vmpId = ((Number) bRow[1]).longValue();
                    brandAmpsOfVmp.computeIfAbsent(vmpId, k -> new ArrayList<>()).add(bRow);
                    brandInfoByAmpId.put(brandAmpId, bRow);
                    if (!ampItemIds.contains(brandAmpId)) {
                        ampItemIds.add(brandAmpId);
                    }
                }
            }
        }

        if (ampItemIds.isEmpty()) {
            return Collections.emptyList();
        }

        // Query 2: available dept stock for those amp items (FEFO order)
        StringBuilder inClause = new StringBuilder();
        for (int i = 0; i < ampItemIds.size(); i++) {
            if (i > 0) inClause.append(',');
            inClause.append(ampItemIds.get(i));
        }

        String sql2 = "SELECT"
                + " s.ID AS stockId,"
                + " s.stock AS availableQty,"
                + " s.itemBatch_ID,"
                + " ib.batchNo,"
                + " ib.dateOfExpire,"
                + " ib.purcahseRate AS purchaseRate,"
                + " ib.retailsaleRate AS retailRate,"
                + " COALESCE(ib.costRate, 0) AS costRate,"
                + " COALESCE(ib.wholesaleRate, 0) AS wholesaleRate,"
                + " ib.item_ID AS ampItemId"
                + " FROM " + stockTable() + " s"
                + " JOIN " + itemBatchTable() + " ib ON ib.ID = s.itemBatch_ID"
                + " WHERE s.department_ID = ?"
                + " AND s.stock > 0.001"
                + " AND (s.retired IS NULL OR s.retired = 0)"
                + " AND ib.item_ID IN (" + inClause + ")"
                + " ORDER BY ib.dateOfExpire ASC";

        @SuppressWarnings("unchecked")
        List<Object[]> stockRows = em.createNativeQuery(sql2)
                .setParameter(1, departmentId)
                .getResultList();

        // Build map: ampItemId → list of stock rows (FEFO order maintained)
        Map<Long, List<Object[]>> stockByAmpItem = new LinkedHashMap<>();
        if (stockRows != null) {
            for (Object[] row : stockRows) {
                long ampId = ((Number) row[9]).longValue();
                stockByAmpItem.computeIfAbsent(ampId, k -> new ArrayList<>()).add(row);
            }
        }

        // Allocate quantities across batches
        List<TransferIssueItemRowDto> result = new ArrayList<>();
        int serialNo = 0;

        for (Object[] reqRow : reqRows) {
            String dtype = reqRow[8] == null ? "" : reqRow[8].toString();
            if ("Vmpp".equals(dtype)) {
                continue;
            }

            long reqBillItemId  = ((Number) reqRow[0]).longValue();
            double requestedQty = toDouble(reqRow[1]);
            double alreadyIssued = toDouble(reqRow[2]);
            double remainingQty  = toDouble(reqRow[3]);
            long itemId          = ((Number) reqRow[5]).longValue();
            String itemName      = reqRow[6] == null ? "" : reqRow[6].toString();
            String itemCode      = reqRow[7] == null ? "" : reqRow[7].toString();
            double packSize      = toDouble(reqRow[9]);
            if (packSize <= 0) packSize = 1.0;
            long ampItemId       = ((Number) reqRow[10]).longValue();
            String deptType      = reqRow[11] == null ? null : reqRow[11].toString();
            boolean isVmp        = "Vmp".equals(dtype);

            if (remainingQty <= 0.001) {
                continue;
            }

            double remainingUnits = remainingQty * packSize;

            // For a Vmp request, merge stock across every brand Amp of that Vmp and
            // allocate FEFO over the combined pool (stock is never recorded against
            // the Vmp itself). For Amp/Ampp, use that item's own stock as before.
            List<Object[]> stocks;
            if (isVmp) {
                List<Object[]> brandAmps = brandAmpsOfVmp.get(itemId);
                if (brandAmps == null || brandAmps.isEmpty()) {
                    stocks = null;
                } else {
                    List<Object[]> merged = new ArrayList<>();
                    for (Object[] brand : brandAmps) {
                        long brandAmpId = ((Number) brand[0]).longValue();
                        List<Object[]> brandStocks = stockByAmpItem.get(brandAmpId);
                        if (brandStocks != null) {
                            merged.addAll(brandStocks);
                        }
                    }
                    merged.sort((a, b) -> {
                        Date da = toUtilDate(a[4]);
                        Date db = toUtilDate(b[4]);
                        long ta = da == null ? Long.MIN_VALUE : da.getTime();
                        long tb = db == null ? Long.MIN_VALUE : db.getTime();
                        return Long.compare(ta, tb);
                    });
                    stocks = merged;
                }
            } else {
                stocks = stockByAmpItem.get(ampItemId);
            }

            if (stocks == null || stocks.isEmpty()) {
                // No stock — include an empty placeholder row so user sees the gap
                TransferIssueItemRowDto empty = new TransferIssueItemRowDto();
                empty.setSerialNo(serialNo++);
                empty.setRequestedBillItemId(reqBillItemId);
                empty.setItemId(itemId);
                empty.setAmpItemId(ampItemId);
                empty.setItemName(itemName);
                empty.setItemCode(itemCode);
                empty.setItemDtype(dtype);
                empty.setDepartmentType(deptType);
                empty.setUnitsPerPack(packSize);
                empty.setRequestedQty(requestedQty);
                empty.setAlreadyIssuedQty(alreadyIssued);
                empty.setRemainingQty(remainingQty);
                empty.setIssuingQty(BigDecimal.ZERO);
                empty.setGrossRate(BigDecimal.ZERO);
                result.add(empty);
                continue;
            }

            double totalAllocatedUnits = 0.0;

            for (Object[] sRow : stocks) {
                if (totalAllocatedUnits >= remainingUnits - 0.001) break;

                double availableUnits = toDouble(sRow[1]);
                if (availableUnits <= 0.001) continue;

                double thisAllocationUnits = Math.min(availableUnits, remainingUnits - totalAllocatedUnits);

                // For Ampp items, only issue complete packs
                if (packSize > 1.0) {
                    double completePacks = Math.floor(thisAllocationUnits / packSize);
                    if (completePacks < 1.0) continue;
                    thisAllocationUnits = completePacks * packSize;
                }

                if (thisAllocationUnits <= 0.001) continue;

                double thisAllocationPacks = thisAllocationUnits / packSize;

                long stockId     = ((Number) sRow[0]).longValue();
                long itemBatchId = ((Number) sRow[2]).longValue();
                String batchNo   = sRow[3] == null ? "" : sRow[3].toString();
                Date doe         = toUtilDate(sRow[4]);
                double purchaseRate  = toDouble(sRow[5]);
                double retailRate    = toDouble(sRow[6]);
                double costRate      = toDouble(sRow[7]);
                double wholesaleRate = toDouble(sRow[8]);

                BigDecimal grossRate = computeTransferRate(purchaseRate, retailRate, costRate, packSize, byPurchaseRate, byCostRate);

                // For a Vmp request, the row's item identity is the specific brand
                // Amp that actually holds the stock being issued, not the generic Vmp.
                long rowItemId    = itemId;
                long rowAmpItemId = ampItemId;
                String rowItemName = itemName;
                String rowItemCode = itemCode;
                String rowDtype     = dtype;
                if (isVmp) {
                    long stockAmpId = ((Number) sRow[9]).longValue();
                    rowItemId = stockAmpId;
                    rowAmpItemId = stockAmpId;
                    rowDtype = "Amp";
                    Object[] brandInfo = brandInfoByAmpId.get(stockAmpId);
                    if (brandInfo != null) {
                        rowItemName = brandInfo[2] == null ? "" : brandInfo[2].toString();
                        rowItemCode = brandInfo[3] == null ? "" : brandInfo[3].toString();
                    }
                }

                TransferIssueItemRowDto dto = new TransferIssueItemRowDto();
                dto.setSerialNo(serialNo++);
                dto.setRequestedBillItemId(reqBillItemId);
                dto.setItemId(rowItemId);
                dto.setAmpItemId(rowAmpItemId);
                dto.setItemName(rowItemName);
                dto.setItemCode(rowItemCode);
                dto.setItemDtype(rowDtype);
                dto.setDepartmentType(deptType);
                dto.setUnitsPerPack(packSize);
                dto.setDeptStockId(stockId);
                dto.setItemBatchId(itemBatchId);
                dto.setBatchNo(batchNo);
                dto.setDateOfExpire(doe);
                dto.setAvailableStock(availableUnits);
                dto.setRequestedQty(requestedQty);
                dto.setAlreadyIssuedQty(alreadyIssued);
                dto.setRemainingQty(remainingQty);
                dto.setIssuingQty(BigDecimal.valueOf(thisAllocationPacks));
                dto.setGrossRate(grossRate);
                dto.setLineTotal(grossRate.multiply(BigDecimal.valueOf(thisAllocationPacks)).doubleValue());
                dto.setPurchaseRate(purchaseRate);
                dto.setRetailRate(retailRate);
                dto.setWholesaleRate(wholesaleRate);
                dto.setCostRate(costRate);
                dto.setBatchRetailRate(retailRate);
                dto.setBatchPurchaseRate(purchaseRate);
                dto.setBatchWholesaleRate(wholesaleRate);
                dto.setBatchCostRate(costRate > 0 ? costRate : null);

                result.add(dto);
                totalAllocatedUnits += thisAllocationUnits;
            }

            if (totalAllocatedUnits <= 0.001) {
                // Stocks exist in map but none allocated (all too small for pack), add empty row
                TransferIssueItemRowDto empty = new TransferIssueItemRowDto();
                empty.setSerialNo(serialNo++);
                empty.setRequestedBillItemId(reqBillItemId);
                empty.setItemId(itemId);
                empty.setAmpItemId(ampItemId);
                empty.setItemName(itemName);
                empty.setItemCode(itemCode);
                empty.setItemDtype(dtype);
                empty.setDepartmentType(deptType);
                empty.setUnitsPerPack(packSize);
                empty.setRequestedQty(requestedQty);
                empty.setAlreadyIssuedQty(alreadyIssued);
                empty.setRemainingQty(remainingQty);
                empty.setIssuingQty(BigDecimal.ZERO);
                empty.setGrossRate(BigDecimal.ZERO);
                result.add(empty);
            }
        }

        return result;
    }

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<String> checkStockSufficiency(List<TransferIssueItemRowDto> items) {
        List<String> errors = new ArrayList<>();
        if (items == null || items.isEmpty()) {
            return errors;
        }

        Map<Long, Double> requiredByStock = new HashMap<>();
        Map<Long, String> labelByStock    = new HashMap<>();

        for (TransferIssueItemRowDto item : items) {
            if (item.getIssuingQty() == null
                    || item.getIssuingQty().compareTo(BigDecimal.ZERO) <= 0
                    || item.getDeptStockId() == null) {
                continue;
            }
            double units = item.getIssuingQty().doubleValue() * item.getUnitsPerPack();
            long   sid   = item.getDeptStockId();
            requiredByStock.merge(sid, units, Double::sum);
            labelByStock.putIfAbsent(sid, item.getItemName() + " (batch " + item.getBatchNo() + ")");
        }

        for (Map.Entry<Long, Double> entry : requiredByStock.entrySet()) {
            long   stockId   = entry.getKey();
            double required  = entry.getValue();
            double available = fetchStockQty(stockId);
            if (available < required - 0.001) {
                errors.add(labelByStock.get(stockId)
                        + ": needs " + required
                        + " units, only " + available + " available in dept stock");
            }
        }
        return errors;
    }

    // TODO(body: retention_namespace_token)
    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public TransferIssuePrintDto settle(Bill bill, List<TransferIssueItemRowDto> items, long issuingDeptId, long issuingInstId, Long staffId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settle — see lower::lir's module docs");
    }

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public TransferIssuePrintDto loadPrintDtoByBillId(long billId) {
        Bill bill = em.find(Bill.class, billId);
        if (bill == null) {
            return null;
        }

        TransferIssuePrintDto dto = new TransferIssuePrintDto();
        dto.setIssueNo(safeStr(bill.getDeptId()));
        dto.setIssuedAt(bill.getCreatedAt());
        dto.setComments(safeStr(bill.getComments()));
        dto.setNetTotal(Math.abs(bill.getNetTotal()));

        Department fromDept = bill.getFromDepartment() != null ? bill.getFromDepartment() : bill.getDepartment();
        if (fromDept != null) {
            dto.setFromDepartmentName(safeStr(fromDept.getName()));
            dto.setDepartmentPrintingName(fromDept.getPrintingName() != null
                    ? fromDept.getPrintingName() : safeStr(fromDept.getName()));
            dto.setDepartmentAddress(safeStr(fromDept.getAddress()));
            dto.setDepartmentPhone1(safeStr(fromDept.getTelephone1()));
            dto.setDepartmentPhone2(safeStr(fromDept.getTelephone2()));
            dto.setDepartmentFax(safeStr(fromDept.getFax()));
            dto.setDepartmentEmail(safeStr(fromDept.getEmail()));
            Institution inst = fromDept.getInstitution();
            if (inst != null) {
                dto.setInstitutionName(safeStr(inst.getName()));
                dto.setInstitutionAddress(safeStr(inst.getAddress()));
                dto.setInstitutionPhone(safeStr(inst.getPhone()));
                dto.setInstitutionFax(safeStr(inst.getFax()));
                dto.setInstitutionEmail(safeStr(inst.getEmail()));
            }
        }

        Department toDept = bill.getToDepartment();
        if (toDept != null) {
            dto.setToDepartmentName(safeStr(toDept.getName()));
        }

        if (bill.getCreater() != null) {
            dto.setIssuedByName(bill.getCreater().getWebUserPerson() != null
                    ? safeStr(bill.getCreater().getWebUserPerson().getName()) : "");
            dto.setIssuedByStaffCode(bill.getCreater().getStaff() != null
                    ? safeStr(bill.getCreater().getStaff().getCode()) : "");
        }

        if (bill.getToStaff() != null && bill.getToStaff().getPerson() != null) {
            dto.setToStaffName(safeStr(bill.getToStaff().getPerson().getNameWithTitle()));
            dto.setToStaffCode(safeStr(bill.getToStaff().getCode()));
        }

        Bill requestBill = bill.getBackwardReferenceBill();
        if (requestBill != null) {
            dto.setRequestNo(safeStr(requestBill.getDeptId()));
            dto.setRequestedAt(requestBill.getCreatedAt());
            if (toDept == null) {
                Department reqFromDept = requestBill.getFromDepartment() != null
                        ? requestBill.getFromDepartment() : requestBill.getDepartment();
                if (reqFromDept != null) {
                    dto.setToDepartmentName(safeStr(reqFromDept.getName()));
                }
            }
        }

        String sql = "SELECT COALESCE(bi.searialno, 0), i.name, COALESCE(i.code, ''),"
                + " ib.batchNo, ib.dateOfExpire,"
                + " ABS(pbi.qtypacks) AS qty, ABS(pbi.qty) AS qtyInUnits,"
                + " ABS(bi.rate) AS rate, ABS(bi.netValue) AS netValue,"
                + " COALESCE(ib.purcahseRate, 0), COALESCE(ib.retailsaleRate, 0),"
                + " COALESCE(ib.costRate, 0)"
                + " FROM " + billItemTable() + " bi"
                + " JOIN " + pharmBillItemTable() + " pbi ON pbi.billItem_ID = bi.ID"
                + " JOIN " + itemBatchTable() + " ib ON ib.ID = pbi.itemBatch_ID"
                + " JOIN " + itemTable() + " i ON i.ID = bi.item_ID"
                + " WHERE bi.bill_ID = ? AND (bi.retired IS NULL OR bi.retired = 0)"
                + " ORDER BY COALESCE(bi.searialno, 0)";

        @SuppressWarnings("unchecked")
        List<Object[]> rows = em.createNativeQuery(sql)
                .setParameter(1, billId)
                .getResultList();

        List<TransferIssueItemPrintDto> items = new ArrayList<>();
        double totalPurchaseValue   = 0.0;
        double totalRetailSaleValue = 0.0;
        double totalCostValue       = 0.0;
        int serial = 1;
        for (Object[] row : rows) {
            TransferIssueItemPrintDto item = new TransferIssueItemPrintDto();
            item.setSerialNo(serial++);
            item.setItemName(row[1] != null ? row[1].toString() : "");
            item.setItemCode(row[2] != null ? row[2].toString() : "");
            item.setBatchNo(row[3] != null ? row[3].toString() : "");
            item.setDateOfExpire(toUtilDate(row[4]));
            double qty    = toDouble(row[5]);
            double units  = toDouble(row[6]);
            double rate   = toDouble(row[7]);
            double net    = toDouble(row[8]);
            double prRate = toDouble(row[9]);
            double rrRate = toDouble(row[10]);
            double crRate = toDouble(row[11]);
            item.setQty(qty);
            item.setQtyInUnits(units);
            item.setRate(rate);
            item.setNetRate(rate);
            item.setNetValue(net);
            item.setPurchaseRate(prRate);
            item.setRetailRate(rrRate);
            item.setCostRate(crRate);
            BigDecimal unitsBd = BigDecimal.valueOf(units);
            BigDecimal purchaseValue = BigDecimal.valueOf(prRate).multiply(unitsBd);
            BigDecimal retailValue   = BigDecimal.valueOf(rrRate).multiply(unitsBd);
            double effectiveCostRate = crRate > 0 ? crRate : prRate;
            BigDecimal costValue     = BigDecimal.valueOf(effectiveCostRate).multiply(unitsBd);
            item.setValueAtPurchaseRate(purchaseValue);
            item.setValueAtRetailRate(retailValue);
            item.setValueAtCostRate(costValue);
            item.setLineGrossTotal(BigDecimal.valueOf(rate).multiply(BigDecimal.valueOf(qty)));
            totalPurchaseValue   += purchaseValue.doubleValue();
            totalRetailSaleValue += retailValue.doubleValue();
            totalCostValue       += costValue.doubleValue();
            items.add(item);
        }
        dto.setItems(items);
        dto.setTotalPurchaseValue(totalPurchaseValue);
        dto.setTotalRetailSaleValue(totalRetailSaleValue);
        dto.setTotalCostValue(totalCostValue);
        return dto;
    }

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public Bill loadRequestBillForView(long billId) {
        Bill bill = em.find(Bill.class, billId);
        if (bill == null) return null;
        if (bill.getFromInstitution() != null) bill.getFromInstitution().getName();
        Department fromDept = bill.getFromDepartment();
        if (fromDept != null) {
            fromDept.getName();
            if (fromDept.getInstitution() != null) fromDept.getInstitution().getName();
        }
        if (bill.getToInstitution() != null) bill.getToInstitution().getName();
        Department toDept = bill.getToDepartment();
        if (toDept != null) {
            toDept.getName();
            if (toDept.getInstitution() != null) toDept.getInstitution().getName();
        }
        if (bill.getInstitution() != null) bill.getInstitution().getName();
        if (bill.getDepartment() != null) bill.getDepartment().getName();
        if (bill.getCreater() != null && bill.getCreater().getWebUserPerson() != null) {
            bill.getCreater().getWebUserPerson().getName();
        }
        if (bill.getApproveUser() != null && bill.getApproveUser().getWebUserPerson() != null) {
            bill.getApproveUser().getWebUserPerson().getName();
        }
        // Bill.forwardReferenceBills holds the bills that point AT this one via THEIR
        // backwardReferenceBill (e.g. an Issue bill pointing at its request) - the
        // Cancel-Request guard (PharmacyBillSearch.isTransferRequestCancellable())
        // reads this to detect a downstream issue, so eager-load it here while the
        // entity is still attached (issue #23112).
        if (bill.getForwardReferenceBills() != null) bill.getForwardReferenceBills().size();
        // This page (pharmacy_transfer_request_list_approved.xhtml) links to the PRE-bill
        // (PHARMACY_TRANSFER_REQUEST_PRE), but Transfer Issues point at the *approved*
        // bill created at Approve time (pre-bill.forwardReferenceBill) - eager-load one
        // hop further so the guard can detect a downstream issue from the pre-bill's view.
        Bill approvedBill = bill.getForwardReferenceBill();
        if (approvedBill != null && approvedBill.getForwardReferenceBills() != null) {
            approvedBill.getForwardReferenceBills().size();
        }
        if (bill.getBillItems() != null) {
            for (BillItem bi : bill.getBillItems()) {
                if (bi.getItem() != null) bi.getItem().getName();
                bi.getPharmaceuticalBillItem();
            }
        }
        return bill;
    }

    private void updateFullyIssuedIfComplete(long requestedBillId, Long updaterId) {
        // Count request bill items that still have remaining qty > 0
        Object countObj = em.createNativeQuery(
                "SELECT COUNT(*) FROM " + billItemTable()
                + " WHERE bill_ID = ?"
                + " AND (retired IS NULL OR retired = 0)"
                + " AND COALESCE(remainingQty, qty) > 0.001")
                .setParameter(1, requestedBillId)
                .getSingleResult();

        long remaining = ((Number) countObj).longValue();

        if (remaining == 0) {
            String updateSql = "UPDATE " + billTable()
                    + " SET fullyIssued=1, fullyIssuedAt=NOW()"
                    + (updaterId != null ? ", fullyIssuedBy_ID=" + updaterId : "")
                    + " WHERE ID=? AND (fullyIssued IS NULL OR fullyIssued=0)";
            em.createNativeQuery(updateSql)
                    .setParameter(1, requestedBillId)
                    .executeUpdate();
        }
    }

    private void deductStock(long stockId, double qty) {
        int updated = em.createNativeQuery(
                "UPDATE " + stockTable() + " SET stock=stock-? WHERE ID=? AND stock>=?")
                .setParameter(1, qty)
                .setParameter(2, stockId)
                .setParameter(3, qty)
                .executeUpdate();
        if (updated == 0) {
            throw new RuntimeException(
                    "Insufficient dept stock for stock ID " + stockId + " (qty=" + qty + ")");
        }
    }

    private long findOrCreateStaffStock(long staffId, long itemBatchId, double initialQty) {
        // Attempt atomic insert; duplicate (staff_ID, itemBatch_ID) is silently ignored.
        em.createNativeQuery(
            "INSERT IGNORE INTO " + stockTable()
            + " (staff_ID, itemBatch_ID, stock, retired,"
            + " itemName, barcode, longCode, dateOfExpire, retailsaleRate)"
            + " SELECT ?, ib.ID, 0, 0,"
            + "   COALESCE(i.name, 'UNKNOWN'),"
            + "   COALESCE(i.barcode, ''),"
            + "   0,"
            + "   ib.dateOfExpire,"
            + "   ib.retailsaleRate"
            + " FROM " + itemBatchTable() + " ib"
            + " JOIN " + itemTable() + " i ON i.ID = ib.item_ID"
            + " WHERE ib.ID = ?"
            + "   AND NOT EXISTS ("
            + "     SELECT 1 FROM " + stockTable() + " s2"
            + "     WHERE s2.staff_ID=? AND s2.itemBatch_ID=?"
            + "       AND (s2.retired IS NULL OR s2.retired=0))")
            .setParameter(1, staffId)
            .setParameter(2, itemBatchId)
            .setParameter(3, staffId)
            .setParameter(4, itemBatchId)
            .executeUpdate();

        // Always re-select — works whether we just inserted or the row already existed.
        @SuppressWarnings("unchecked")
        List<Object> found = em.createNativeQuery(
                "SELECT ID FROM " + stockTable()
                + " WHERE staff_ID=? AND itemBatch_ID=?"
                + " AND (retired IS NULL OR retired=0) LIMIT 1")
                .setParameter(1, staffId)
                .setParameter(2, itemBatchId)
                .getResultList();

        if (found.isEmpty()) {
            throw new RuntimeException(
                "Could not find or create staff stock for staffId=" + staffId
                + " itemBatchId=" + itemBatchId);
        }
        return ((Number) found.get(0)).longValue();
    }

    private double fetchStockQty(long stockId) {
        Object result = em.createNativeQuery(
                "SELECT stock FROM " + stockTable() + " WHERE ID=?")
                .setParameter(1, stockId)
                .getSingleResult();
        return result == null ? 0.0 : ((Number) result).doubleValue();
    }

    private StockAggregateResult computeAggregates(long itemId, long ampItemId, long itemBatchId, long departmentId, long institutionId, double postUpdateStockQty, double retailRate, double purchaseRate, double costRate) {
        StockAggregateResult r = new StockAggregateResult();
        r.setStockQty(postUpdateStockQty);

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

        double instBatchQty  = batchRow[0] == null ? 0.0 : ((Number) batchRow[0]).doubleValue();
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

    private static double toDouble(Object o) {
        return o == null ? 0.0 : ((Number) o).doubleValue();
    }

    private static java.util.Date toUtilDate(Object o) {
        if (o == null) return null;
        if (o instanceof java.sql.Date)      return new java.util.Date(((java.sql.Date) o).getTime());
        if (o instanceof java.sql.Timestamp) return new java.util.Date(((java.sql.Timestamp) o).getTime());
        if (o instanceof java.time.LocalDateTime) {
            return java.util.Date.from(((java.time.LocalDateTime) o)
                    .atZone(java.time.ZoneId.systemDefault()).toInstant());
        }
        if (o instanceof java.time.LocalDate) {
            return java.util.Date.from(((java.time.LocalDate) o)
                    .atStartOfDay(java.time.ZoneId.systemDefault()).toInstant());
        }
        return null;
    }

    private void insertStockHistory(long pbId, TransferIssueItemRowDto item, StockAggregateResult agg, long ampItemId, long itemBatchId, long departmentId, long institutionId) {
        Date now = new Date();
        Calendar cal = Calendar.getInstance();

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
            + " retired)"
            + " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0)")
            .setParameter(1, pbId)
            .setParameter(2, itemBatchId)
            .setParameter(3, institutionId)
            .setParameter(4, departmentId)
            .setParameter(5, ampItemId)
            .setParameter(6, item.getBatchRetailRate())
            .setParameter(7, item.getBatchWholesaleRate())
            .setParameter(8, item.getBatchPurchaseRate())
            .setParameter(9, item.getBatchCostRate() != null ? item.getBatchCostRate() : item.getBatchPurchaseRate())
            .setParameter(10, new java.sql.Date(now.getTime()))
            .setParameter(11, new Timestamp(now.getTime()))
            .setParameter(12, new Timestamp(now.getTime()))
            .setParameter(13, agg.getStockQty())
            .setParameter(14, agg.getInstitutionBatchQty())
            .setParameter(15, agg.getTotalBatchQty())
            .setParameter(16, agg.getDepartmentItemStock())
            .setParameter(17, agg.getInstitutionItemStock())
            .setParameter(18, agg.getTotalItemStock())
            .setParameter(19, agg.getStockQty() * item.getBatchRetailRate())
            .setParameter(20, agg.getStockQty() * item.getBatchPurchaseRate())
            .setParameter(21, agg.getStockQty() * (item.getBatchCostRate() != null
                    ? item.getBatchCostRate() : item.getBatchPurchaseRate()))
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
            .executeUpdate();
    }

    private double[] insertFinanceDetails(long billId, long[] biIds, long[] pbIds, List<TransferIssueItemRowDto> items) {
        BigDecimal totalCostValue       = BigDecimal.ZERO;
        BigDecimal totalPurchaseValue   = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValue = BigDecimal.ZERO;
        BigDecimal totalWholesaleValue  = BigDecimal.ZERO;
        BigDecimal totalQuantity        = BigDecimal.ZERO;
        BigDecimal billNetTotal         = BigDecimal.ZERO;

        for (int i = 0; i < items.size(); i++) {
            TransferIssueItemRowDto item = items.get(i);

            BigDecimal packs      = item.getIssuingQty();
            BigDecimal upb        = BigDecimal.valueOf(item.getUnitsPerPack() > 0 ? item.getUnitsPerPack() : 1.0);
            BigDecimal qty        = packs;
            BigDecimal qtyByUnits = packs.multiply(upb);

            BigDecimal grossRate      = item.getGrossRate() != null ? item.getGrossRate() : BigDecimal.ZERO;
            BigDecimal lineGrossTotal = grossRate.multiply(packs); // positive for issue (revenue)

            BigDecimal batchRetail    = BigDecimal.valueOf(item.getBatchRetailRate());
            BigDecimal batchPurchase  = BigDecimal.valueOf(item.getBatchPurchaseRate());
            BigDecimal batchWholesale = BigDecimal.valueOf(item.getBatchWholesaleRate());
            BigDecimal costRate = (item.getBatchCostRate() != null && item.getBatchCostRate() > 0)
                    ? BigDecimal.valueOf(item.getBatchCostRate())
                    : batchPurchase;

            BigDecimal itemCostValue      = costRate.multiply(qtyByUnits);
            BigDecimal itemRetailValue    = batchRetail.multiply(qtyByUnits);
            BigDecimal itemPurchaseValue  = batchPurchase.multiply(qtyByUnits);
            BigDecimal itemWholesaleValue = batchWholesale.multiply(qtyByUnits);

            BillItemFinanceDetails bifd = new BillItemFinanceDetails();
            bifd.setBillItem(em.getReference(BillItem.class, biIds[i]));
            bifd.setCreatedAt(new Date());

            bifd.setLineNetRate(grossRate);
            bifd.setGrossRate(grossRate);
            bifd.setLineGrossRate(grossRate);
            bifd.setBillCostRate(BigDecimal.ZERO);
            bifd.setTotalCostRate(costRate);
            bifd.setLineCostRate(costRate);
            bifd.setCostRate(costRate);
            bifd.setPurchaseRate(BigDecimal.valueOf(item.getPurchaseRate()));
            bifd.setRetailSaleRate(BigDecimal.valueOf(item.getRetailRate()));
            bifd.setWholesaleRate(BigDecimal.valueOf(item.getWholesaleRate()));

            // Issue direction: positive line totals (revenue)
            bifd.setLineGrossTotal(lineGrossTotal);
            bifd.setGrossTotal(lineGrossTotal);
            bifd.setLineNetTotal(lineGrossTotal);
            bifd.setNetTotal(lineGrossTotal);

            // Cost values (what the stock was worth)
            bifd.setLineCost(itemCostValue.negate()); // negative cost-of-goods for issue
            bifd.setBillCost(BigDecimal.ZERO);
            bifd.setTotalCost(itemCostValue.negate());

            // Stock-out: inventory valuations are NEGATIVE (#23071), so the
            // cancellation's positive values net the issue to zero.
            bifd.setValueAtCostRate(itemCostValue.negate());
            bifd.setValueAtPurchaseRate(itemPurchaseValue.negate());
            bifd.setValueAtRetailRate(itemRetailValue.negate());
            bifd.setValueAtWholesaleRate(itemWholesaleValue.negate());

            // Quantities — negative for issue (stock going out)
            bifd.setQuantity(qty.negate());
            bifd.setQuantityByUnits(qtyByUnits.negate());
            bifd.setTotalQuantity(qty.negate());
            bifd.setFreeQuantity(BigDecimal.ZERO);
            bifd.setFreeQuantityByUnits(BigDecimal.ZERO);
            bifd.setUnitsPerPack(upb);

            bifd.setLineDiscount(BigDecimal.ZERO);
            bifd.setLineExpense(BigDecimal.ZERO);
            bifd.setLineTax(BigDecimal.ZERO);
            bifd.setTotalDiscount(BigDecimal.ZERO);
            bifd.setTotalExpense(BigDecimal.ZERO);
            bifd.setTotalTax(BigDecimal.ZERO);
            bifd.setProfitMargin(BigDecimal.ZERO);

            em.persist(bifd);
            em.flush();

            em.createNativeQuery("UPDATE " + billItemTable()
                    + " SET BILLITEMFINANCEDETAILS_ID=? WHERE ID=?")
                    .setParameter(1, bifd.getId())
                    .setParameter(2, biIds[i])
                    .executeUpdate();

            em.createNativeQuery("UPDATE " + pharmBillItemTable()
                    + " SET costRate=?, costValue=?, retailValue=?, purchaseValue=? WHERE ID=?")
                    .setParameter(1, costRate.doubleValue())
                    .setParameter(2, itemCostValue.doubleValue())
                    .setParameter(3, itemRetailValue.doubleValue())
                    .setParameter(4, itemPurchaseValue.doubleValue())
                    .setParameter(5, pbIds[i])
                    .executeUpdate();

            totalCostValue       = totalCostValue.add(itemCostValue);
            totalPurchaseValue   = totalPurchaseValue.add(itemPurchaseValue);
            totalRetailSaleValue = totalRetailSaleValue.add(itemRetailValue);
            totalWholesaleValue  = totalWholesaleValue.add(itemWholesaleValue);
            totalQuantity        = totalQuantity.add(qty);
            billNetTotal         = billNetTotal.add(grossRate.multiply(packs));
        }

        // BillFinanceDetails — netTotal positive (revenue); purchase/retail/cost/wholesale
        // negative (stock-out = loss of inventory value), matching the sign convention of
        // the existing JPA-based transfer issue controller.
        Bill billRef = em.getReference(Bill.class, billId);
        BillFinanceDetails bfd = new BillFinanceDetails();
        bfd.setBill(billRef);
        bfd.setCreatedAt(new Date());
        bfd.setNetTotal(billNetTotal);
        bfd.setGrossTotal(billNetTotal);
        // Bill-level line totals = sum of the item lines (each bifd.lineNetTotal
        // above), the same value the JPA issue path stores; the Transfer Issue
        // reports read these (#25389).
        bfd.setLineNetTotal(billNetTotal);
        bfd.setLineGrossTotal(billNetTotal);
        bfd.setTotalCostValue(totalCostValue.negate());
        bfd.setTotalPurchaseValue(totalPurchaseValue.negate());
        bfd.setTotalRetailSaleValue(totalRetailSaleValue.negate());
        bfd.setTotalWholesaleValue(totalWholesaleValue.negate());
        bfd.setTotalQuantity(totalQuantity.negate());
        bfd.setTotalFreeQuantity(BigDecimal.ZERO);
        em.persist(bfd);
        em.flush();

        em.createNativeQuery("UPDATE " + billTable() + " SET BILLFINANCEDETAILS_ID=? WHERE ID=?")
                .setParameter(1, bfd.getId())
                .setParameter(2, billId)
                .executeUpdate();

        return new double[]{
            billNetTotal.doubleValue(),         // [0] netTotal
            totalCostValue.doubleValue(),       // [1] totalCostValue
            totalPurchaseValue.doubleValue(),   // [2] totalPurchaseValue
            totalRetailSaleValue.doubleValue(), // [3] totalRetailSaleValue
            totalWholesaleValue.doubleValue()   // [4] totalWholesaleValue
        };
    }

    private BigDecimal computeTransferRate(double purchaseRate, double retailRate, double costRate, double packSize, boolean byPurchaseRate, boolean byCostRate) {
        double unitRate;
        if (byPurchaseRate) {
            unitRate = purchaseRate;
        } else if (byCostRate) {
            unitRate = costRate;
        } else {
            unitRate = retailRate;
        }
        // grossRate per pack = unitRate * unitsPerPack
        return BigDecimal.valueOf(unitRate * (packSize > 0 ? packSize : 1.0));
    }

    private static String safeStr(String s) {
        return s != null ? s : "";
    }

    private String resolveTable(String upperName) {
        Object name = em.createNativeQuery("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES" + " WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ? LIMIT 1").setParameter(1, upperName).getSingleResult();
        return name.toString();
    }

    private String stockHistoryTable() {
        if (tStockHistory == null) {
            tStockHistory = resolveTable("STOCKHISTORY");
        }
        return tStockHistory;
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

    private String departmentTable() {
        if (tDepartment == null) {
            tDepartment = resolveTable("DEPARTMENT");
        }
        return tDepartment;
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

    private String itemTable() {
        if (tItem == null) {
            tItem = resolveTable("ITEM");
        }
        return tItem;
    }
}
