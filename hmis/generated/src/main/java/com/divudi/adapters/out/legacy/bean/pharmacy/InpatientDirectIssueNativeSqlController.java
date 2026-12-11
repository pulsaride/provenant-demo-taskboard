package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.dto.BillItemData;
import com.divudi.domain.core.data.dto.PrintBillData;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: nativeSqlService: target_not_managed)
// TODO(field: ejb_reference_not_carried: priceMatrixNativeSqlService: target_not_managed)
// TODO(field: ejb_reference_not_carried: pharmacySubstituteService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InpatientDirectIssueNativeSqlController implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(InpatientDirectIssueNativeSqlController.class.getName());

    @Inject
    private SessionController sessionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private PharmacyService pharmacyService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.InpatientPackageItemFacade inpatientPackageItemFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.RoomFacilityChargeFacade roomFacilityChargeFacade;

    private PatientEncounter patientEncounter;

    private Bill preBill;

    private PrintBillData printBill;

    private List<BillItemData> printBillItems;

    private BillItem billItem;

    private Double qty;

    private StockDTO selectedStockDto;

    private Long selectedStockId;

    private List<StockDTO> lastAutocompleteResults;

    private List<BillItemData> billItemDataList;

    private boolean billPreview = false;

    private String errorMessage = "";

    private double marginTotal = 0.0;

    private Bill sourceItemRequest;

    private BillItemData itemDataForSubstitution;

    private StockDTO selectedSubstituteStock;

    private List<StockDTO> substituteStocks;
    // TODO(methods_dropped_legacy_signature: handleStockSelect)

    @PostConstruct
    public void init() {
        resetAll();
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    public void settleInpatientDirectIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleInpatientDirectIssue — see lower::lir's module docs");
    }

    private boolean validateRoomForSettle() {
        if ((patientEncounter.getAdmissionType() != null) && patientEncounter.getAdmissionType().isRoomChargesAllowed()) {
            if (patientEncounter.getCurrentPatientRoom() == null) {
                JsfUtil.addErrorMessage("Please select a patient room.");
                return false;
            }
            if (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge() == null) {
                JsfUtil.addErrorMessage("Please set up the room facility charge.");
                return false;
            }
        }
        return true;
    }

    private Department determineMatrixDepartment() {
        boolean matrixByAdmissionDept = configOptionApplicationController.getBooleanValueByKey(
                "Price Matrix is calculated from Inpatient Department for "
                + sessionController.getDepartment().getName(), true);
        boolean matrixByIssuingDept = configOptionApplicationController.getBooleanValueByKey(
                "Price Matrix is calculated from Issuing Department for "
                + sessionController.getDepartment().getName(), true);

        if (matrixByAdmissionDept) {
            if (patientEncounter == null) {
                return sessionController.getDepartment();
            }
            if (patientEncounter.getCurrentPatientRoom() == null) {
                return sessionController.getDepartment();
            }
            if (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge() != null) {
                RoomFacilityCharge rfc = patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge();
                Department dept = rfc.getDepartment();
                if (dept == null) {
                    // The shared L2 cache can hold a RoomFacilityCharge whose
                    // department association was still unset when it was first
                    // cached (e.g. the room-to-department link was added later,
                    // via a path that didn't go through this persistence unit).
                    // Force a fresh read before giving up.
                    RoomFacilityCharge fresh = roomFacilityChargeFacade.findFreshByJpql(
                            "select r from RoomFacilityCharge r where r.id = :id",
                            Collections.singletonMap("id", rfc.getId()));
                    dept = fresh != null ? fresh.getDepartment() : null;
                    if (dept != null) {
                        LOGGER.log(Level.WARNING, "RoomFacilityCharge id={0} had a stale null department in cache; "
                                + "resolved to department id={1} after a fresh read.",
                                new Object[]{rfc.getId(), dept.getId()});
                    } else {
                        LOGGER.log(Level.WARNING, "RoomFacilityCharge id={0} has no department even after a fresh, "
                                + "cache-bypassing read; this room is genuinely unmapped to a department.",
                                rfc.getId());
                    }
                }
                return dept;
            }
        } else if (matrixByIssuingDept) {
            return sessionController.getDepartment();
        }
        return sessionController.getDepartment();
    }

    private Long resolveCurrentRoomCategoryId() {
        if ((((patientEncounter == null) || (patientEncounter.getCurrentPatientRoom() == null)) || (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge() == null)) || (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge().getRoomCategory() == null)) {
            return null;
        }
        return patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge().getRoomCategory().getId();
    }

    private Bill buildBillHeader(Department matrixDept) {
        Bill b = preBill != null ? preBill : new PreBill();

        b.setBillType(BillType.PharmacyBhtPre);
        b.setBillTypeAtomic(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);

        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearly(
                sessionController.getLoggedUser().getDepartment(),
                BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
        b.setInsId(deptId);
        b.setDeptId(deptId);

        b.setDepartment(sessionController.getLoggedUser().getDepartment());
        b.setInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        b.setPatient(patientEncounter.getPatient());
        b.setPatientEncounter(patientEncounter);
        b.setFromDepartment(matrixDept);
        b.setFromInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        b.setBillDate(new Date());
        b.setBillTime(new Date());
        b.setCreatedAt(Calendar.getInstance().getTime());
        b.setCreater(sessionController.getLoggedUser());

        // Totals will be updated by the service
        b.setTotal(0.0);
        b.setNetTotal(0.0);
        b.setGrantTotal(0.0);

        if (sourceItemRequest != null) {
            b.setReferenceBill(sourceItemRequest);
        }

        return b;
    }

    // TODO(body: retention_calls_stubbed_member:computeMarginAndDiscount)
    public void addBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:priceMatrixNativeSqlService)
    private double[] computeMarginAndDiscount(long itemId, double lineRetailRate, double absQty) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for computeMarginAndDiscount — see lower::lir's module docs");
    }

    private double[] fetchBatchRates(Long itemBatchId) {
        if (itemBatchId == null) {
            return new double[]{0, 0, 0, 0};
        }
        Map<String, Object> params = new HashMap<>();
        params.put("id", itemBatchId);
        String jpql = "SELECT ib.retailsaleRate, ib.purcahseRate, ib.wholesaleRate, COALESCE(ib.costRate, 0) "
                + "FROM ItemBatch ib WHERE ib.id = :id";
        try {
            Object[] row = (Object[]) itemBatchFacade.findLightsByJpql(jpql, params, TemporalType.DATE, 1)
                    .stream().findFirst().orElse(null);
            if (row == null) return new double[]{0, 0, 0, 0};
            return new double[]{
                toDouble(row[0]),
                toDouble(row[1]),
                toDouble(row[2]),
                toDouble(row[3])
            };
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not fetch batch rates for itemBatchId={0}", itemBatchId);
            return new double[]{0, 0, 0, 0};
        }
    }

    private long resolveAmpItemId(Long itemId) {
        if (itemId == null) return 0L;
        try {
            // JPQL query: select AMP ID only if item is an Ampp; returns empty if not Ampp.
            // Does not load the full Item entity — scalar projection only.
            Map<String, Object> params = new HashMap<>();
            params.put("id", itemId);
            List<?> result = itemFacade.findLightsByJpql(
                    "SELECT i.amp.id FROM Item i WHERE i.id = :id AND TYPE(i) = Ampp",
                    params, TemporalType.DATE, 1);
            if (result != null && !result.isEmpty() && result.get(0) != null) {
                return ((Number) result.get(0)).longValue();
            }
            return itemId;
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not resolve AMP for itemId={0}: {1}",
                    new Object[]{itemId, e.getMessage()});
            return itemId;
        }
    }

    private static double toDouble(Object o) {
        return o == null ? 0.0 : ((Number) o).doubleValue();
    }

    public void removeBillItemData(BillItemData bid) {
        if (billItemDataList != null) {
            billItemDataList.remove(bid);
        }
        calTotal();
    }

    private void calTotal() {
        if (getPreBill() == null) return;
        double netTot = 0.0;
        double grossTot = 0.0;
        double discountTot = 0.0;
        double marginTot = 0.0;
        if (billItemDataList != null) {
            for (BillItemData bid : billItemDataList) {
                netTot += Math.abs(bid.getNetValue());
                grossTot += Math.abs(bid.getGrossValue());
                discountTot += bid.getDiscountValue();
                marginTot += bid.getMarginValue();
            }
        }
        getPreBill().setNetTotal(netTot);
        getPreBill().setTotal(grossTot);
        getPreBill().setGrantTotal(grossTot);
        getPreBill().setDiscount(discountTot);
        marginTotal = marginTot;
    }

    public List<StockDTO> completeAvailableStockOptimizedDto(String qry) {
        if (qry == null || qry.trim().isEmpty()) {
            lastAutocompleteResults = new ArrayList<>();
            return lastAutocompleteResults;
        }
        qry = qry.replaceAll("[\\n\\r]", "").trim();

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("department", sessionController.getLoggedUser().getDepartment());
        parameters.put("stockMin", 0.0);
        parameters.put("query", "%" + qry + "%");

        String sql = "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "i.id, i.itemBatch.id, i.itemBatch.item.id, i.itemBatch.item.name, i.itemBatch.item.code, "
                + "i.itemBatch.item.name, i.itemBatch.retailsaleRate, i.stock, i.itemBatch.dateOfExpire) "
                + "FROM Stock i "
                + "WHERE i.stock > :stockMin "
                + "AND i.department = :department "
                + "AND i.itemBatch.item.name LIKE :query "
                + "ORDER BY i.itemBatch.item.name, i.itemBatch.dateOfExpire";

        lastAutocompleteResults = (List<StockDTO>) stockFacade.findLightsByJpql(sql, parameters, TemporalType.TIMESTAMP, 20);
        return lastAutocompleteResults != null ? lastAutocompleteResults : new ArrayList<>();
    }

    public StockDTO findEarliestExpiryStockForItem(Long itemId, double qty) {
        if (itemId == null) {
            return null;
        }
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("department", sessionController.getLoggedUser().getDepartment());
        parameters.put("itemId", itemId);
        parameters.put("stockMin", qty);

        parameters.put("today", new Date());

        String sql = "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "i.id, i.itemBatch.id, i.itemBatch.item.id, i.itemBatch.item.name, i.itemBatch.item.code, "
                + "i.itemBatch.item.name, i.itemBatch.retailsaleRate, i.stock, i.itemBatch.dateOfExpire) "
                + "FROM Stock i "
                + "WHERE i.stock >= :stockMin "
                + "AND i.department = :department "
                + "AND i.itemBatch.item.id = :itemId "
                + "AND (i.itemBatch.dateOfExpire IS NULL OR i.itemBatch.dateOfExpire >= :today) "
                + "ORDER BY i.itemBatch.dateOfExpire";

        @SuppressWarnings("unchecked")
        List<StockDTO> results = (List<StockDTO>) stockFacade.findLightsByJpql(sql, parameters, TemporalType.TIMESTAMP, 1);
        return results != null && !results.isEmpty() ? results.get(0) : null;
    }

    // TODO(body: retention_calls_stubbed_member:addBillItem)
    public String navigateToDirectIssueFromItemRequest(Bill itemRequest, List<BillItem> remainingLines) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDirectIssueFromItemRequest — see lower::lir's module docs");
    }

    // handleStockSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:nativeSqlService)
    @SuppressWarnings(value = "unchecked")
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    public void resetAll() {
        patientEncounter = null;
        preBill = null;
        printBill = null;
        printBillItems = null;
        billItem = null;
        qty = null;
        selectedStockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
        billItemDataList = null;
        billPreview = false;
        errorMessage = "";
        marginTotal = 0.0;
        sourceItemRequest = null;
    }

    private void clearBill() {
        preBill = null;
        billItemDataList = null;
        marginTotal = 0.0;
        sourceItemRequest = null;
    }

    private void clearBillItem() {
        billItem = null;
        qty = null;
        selectedStockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
    }

    private boolean isDecimalQuantityNotAllowed(Double quantity, Long itemId) {
        if (quantity == null || quantity % 1 == 0) {
            return false;
        }
        if (configOptionApplicationController.getBooleanValueByKey(
                "Pharmacy Direct Issue to BHT - Allow Decimals Universally", false)) {
            return false;
        }
        Item item = itemId != null ? itemFacade.find(itemId) : null;
        if (item != null && item.isAllowFractions()) {
            return false;
        }
        return configOptionApplicationController.getBooleanValueByKey(
                "Pharmacy Direct Issue to BHT - Quantity Must Be Integer", true);
    }

    public void onEdit(BillItemData bid) {
        if (bid.getQty() <= 0) {
            bid.setQty(0);
            JsfUtil.addErrorMessage("Quantity must be greater than zero.");
            return;
        }
        if (isDecimalQuantityNotAllowed(bid.getQty(), bid.getItemId())) {
            bid.setQty(0);
            JsfUtil.addErrorMessage("Please enter only whole numbers (integers). Decimal values are not allowed for this item.");
            return;
        }
        double absQty = Math.abs(bid.getQty());
        double gross = absQty * bid.getRate();
        double discountVal = (bid.getDiscountPercent() / 100.0) * gross;
        // marginRate = netRate - rate + discountRate (since netRate = rate + marginRate - discountRate)
        double marginVal = (bid.getNetRate() - bid.getRate() * (1.0 - bid.getDiscountPercent() / 100.0)) * absQty;
        bid.setGrossValue(-gross);
        bid.setDiscountValue(discountVal);
        bid.setMarginValue(marginVal);
        bid.setNetValue(-absQty * bid.getNetRate());
        bid.setPbiQty(-absQty);
        calTotal();
    }

    // TODO(body: body_reaches_dropped_member:pharmacySubstituteService)
    public void prepareSubstitute(BillItemData bid) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareSubstitute — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:computeMarginAndDiscount)
    public void replaceSelectedSubstitute() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceSelectedSubstitute — see lower::lir's module docs");
    }

    public Bill getPreBill() {
        if (preBill == null) {
            preBill = new PreBill();
        }
        return preBill;
    }

    public void setPreBill(Bill preBill) {
        this.preBill = preBill;
    }

    public PrintBillData getPrintBill() {
        return printBill;
    }

    public void setPrintBill(PrintBillData printBill) {
        this.printBill = printBill;
    }

    public List<BillItemData> getPrintBillItems() {
        return printBillItems;
    }

    public void setPrintBillItems(List<BillItemData> printBillItems) {
        this.printBillItems = printBillItems;
    }

    public BillItem getBillItem() {
        if (billItem == null) {
            billItem = new BillItem();
            PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
            pbi.setBillItem(billItem);
            billItem.setPharmaceuticalBillItem(pbi);
        }
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    public Double getPreviewRate() {
        if (selectedStockDto == null) {
            return null;
        }
        return selectedStockDto.getRetailRate();
    }

    public Double getPreviewNetValue() {
        if (selectedStockDto == null || qty == null) return null;
        double rate = selectedStockDto.getRetailRate() != null ? selectedStockDto.getRetailRate() : 0.0;
        return rate * Math.abs(qty);
    }

    public StockDTO getSelectedStockDto() {
        return selectedStockDto;
    }

    public void setSelectedStockDto(StockDTO selectedStockDto) {
        this.selectedStockDto = selectedStockDto;
    }

    public Long getSelectedStockId() {
        return selectedStockId;
    }

    public void setSelectedStockId(Long selectedStockId) {
        this.selectedStockId = selectedStockId;
    }

    public List<StockDTO> getLastAutocompleteResults() {
        return lastAutocompleteResults;
    }

    public List<BillItemData> getBillItemDataList() {
        if (billItemDataList == null) {
            billItemDataList = new ArrayList<>();
        }
        return billItemDataList;
    }

    public void setBillItemDataList(List<BillItemData> billItemDataList) {
        this.billItemDataList = billItemDataList;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public boolean isBillPreview() {
        return billPreview;
    }

    public void setBillPreview(boolean billPreview) {
        this.billPreview = billPreview;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public double getMarginTotal() {
        return marginTotal;
    }

    public BillItemData getItemDataForSubstitution() {
        return itemDataForSubstitution;
    }

    public void setItemDataForSubstitution(BillItemData itemDataForSubstitution) {
        this.itemDataForSubstitution = itemDataForSubstitution;
    }

    public StockDTO getSelectedSubstituteStock() {
        return selectedSubstituteStock;
    }

    public void setSelectedSubstituteStock(StockDTO selectedSubstituteStock) {
        this.selectedSubstituteStock = selectedSubstituteStock;
    }

    public List<StockDTO> getSubstituteStocks() {
        return substituteStocks;
    }

    public void setSubstituteStocks(List<StockDTO> substituteStocks) {
        this.substituteStocks = substituteStocks;
    }

    public StockDtoConverter getStockDtoConverter() {
        return new StockDtoConverter();
    }

    // TODO(nested_supertype_dropped: Converter)
    public class StockDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
