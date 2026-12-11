package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PharmacyReportController;
import com.divudi.adapters.out.legacy.bean.report.PharmacyReportController.DirectPurchaseReportDto;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.StockCorrectionRow;
import com.divudi.core.data.dto.BillItemDTO;
import com.divudi.adapters.out.legacy.core.data.dto.OpDrugReturnRowDto;
import com.divudi.domain.core.data.dto.StockConsumptionItemDto;
import com.divudi.adapters.out.legacy.core.data.dto.StockLedgerDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyReportControllerEndpoints {

    private final ObjectProvider<PharmacyReportController> pharmacyReportControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacyReportControllerEndpoints(ObjectProvider<PharmacyReportController> pharmacyReportControllerProvider, ApplicationGates gates) {
        this.pharmacyReportControllerProvider = pharmacyReportControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/totalSaleValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalsalevalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/costValueTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerCostvaluetotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCostValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/documentType")
    public ResponseEntity<String> apiPharmacyreportcontrollerDocumenttype() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDocumentType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/calAllInTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerCalallintotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCalAllInTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyReportController/updateDateRange")
    public ResponseEntity<Void> apiPharmacyreportcontrollerUpdatedaterange(@RequestBody String body) {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.setDateRange(body);
        bean.updateDateRange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/billItemsDtos")
    public ResponseEntity<List<PharmacyReportControllerBillItemsDtosView>> apiPharmacyreportcontrollerBillitemsdtos() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<BillItemDTO> legacyItems = bean.getBillItemsDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerBillItemsDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerBillItemsDtosView(String batchNo, String billCreatedAt, String billDeptId, Double costRate, String itemCode, String itemName, Double qty, Double retailRate) {}

    private static PharmacyReportControllerBillItemsDtosView toPharmacyReportControllerBillItemsDtosView(BillItemDTO source) {
        return source == null ? null : new PharmacyReportControllerBillItemsDtosView(source.getBatchNo(), source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getBillDeptId(), source.getCostRate(), source.getItemCode(), source.getItemName(), source.getQty(), source.getRetailRate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyReportController/updateMovementDateRange")
    public ResponseEntity<Void> apiPharmacyreportcontrollerUpdatemovementdaterange(@RequestBody String body) {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.setMovementDateRange(body);
        bean.updateMovementDateRange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoOpDrugReturnRetailTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtoopdrugreturnretailtotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoOpDrugReturnRetailTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/stockConsumptionItemDtos")
    public ResponseEntity<List<PharmacyReportControllerStockConsumptionItemDtosView>> apiPharmacyreportcontrollerStockconsumptionitemdtos() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<StockConsumptionItemDto> legacyItems = bean.getStockConsumptionItemDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerStockConsumptionItemDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerStockConsumptionItemDtosView(String batchNo, Long billId, Long billItemId, String comments, double costRate, double costValue, String createdAt, String deptId, String itemCode, String itemName, String measurementUnitName, double netTotal, double purchaseRate, double purchaseValue, double qty, String referenceBillDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) Long referenceBillId, double retailRate, double retailValue, String toDepartmentName) {}

    private static PharmacyReportControllerStockConsumptionItemDtosView toPharmacyReportControllerStockConsumptionItemDtosView(StockConsumptionItemDto source) {
        return source == null ? null : new PharmacyReportControllerStockConsumptionItemDtosView(source.getBatchNo(), source.getBillId(), source.getBillItemId(), source.getComments(), source.getCostRate(), source.getCostValue(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getItemCode(), source.getItemName(), source.getMeasurementUnitName(), source.getNetTotal(), source.getPurchaseRate(), source.getPurchaseValue(), source.getQty(), source.getReferenceBillDeptId(), null, source.getRetailRate(), source.getRetailValue(), source.getToDepartmentName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoStockConsumptionPurchaseTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtostockconsumptionpurchasetotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoStockConsumptionPurchaseTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/stockSaleValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerStocksalevalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStockSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/fromDate")
    public ResponseEntity<Date> apiPharmacyreportcontrollerFromdate() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoList")
    public ResponseEntity<List<PharmacyReportControllerDtoListView>> apiPharmacyreportcontrollerDtolist() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<DirectPurchaseReportDto> legacyItems = bean.getDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerDtoListView(String billDate, Long billId, String billNo, double freeQuantity, String itemName, double purchaseRate, double purchaseValue, double quantity, double saleRate, double saleValue) {}

    private static PharmacyReportControllerDtoListView toPharmacyReportControllerDtoListView(DirectPurchaseReportDto source) {
        return source == null ? null : new PharmacyReportControllerDtoListView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillId(), source.getBillNo(), source.getFreeQuantity(), source.getItemName(), source.getPurchaseRate(), source.getPurchaseValue(), source.getQuantity(), source.getSaleRate(), source.getSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/consignmentItem")
    public ResponseEntity<Boolean> apiPharmacyreportcontrollerConsignmentitem() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isConsignmentItem());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/sortType")
    public ResponseEntity<String> apiPharmacyreportcontrollerSorttype() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSortType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/totalValueAtRetailRate")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalvalueatretailrate() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getTotalValueAtRetailRate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/quantity")
    public ResponseEntity<Double> apiPharmacyreportcontrollerQuantity() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getQuantity());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/totalValueAtCostRate")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalvalueatcostrate() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getTotalValueAtCostRate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/netTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerNettotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/includeArchived")
    public ResponseEntity<Boolean> apiPharmacyreportcontrollerIncludearchived() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeArchived());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/reportType")
    public ResponseEntity<String> apiPharmacyreportcontrollerReporttype() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dateRange")
    public ResponseEntity<String> apiPharmacyreportcontrollerDaterange() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getDateRange());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/totalCostValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalcostvalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/billTypes")
    public ResponseEntity<BillType[]> apiPharmacyreportcontrollerBilltypes() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/stockPurchaseValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerStockpurchasevalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyreportcontrollerPaymentmethod() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/stockCorrectionRows")
    public ResponseEntity<List<PharmacyReportControllerStockCorrectionRowsView>> apiPharmacyreportcontrollerStockcorrectionrows() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<StockCorrectionRow> legacyItems = bean.getStockCorrectionRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerStockCorrectionRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerStockCorrectionRowsView(double afterAdjustment, double beforeAdjustment, double costRate, String itemName, BigDecimal preciseOldValue, BigDecimal quantity) {}

    private static PharmacyReportControllerStockCorrectionRowsView toPharmacyReportControllerStockCorrectionRowsView(StockCorrectionRow source) {
        return source == null ? null : new PharmacyReportControllerStockCorrectionRowsView(source.getAfterAdjustment(), source.getBeforeAdjustment(), source.getCostRate(), source.getItemName(), source.getPreciseOldValue(), source.getQuantity());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/stockQty")
    public ResponseEntity<Double> apiPharmacyreportcontrollerStockqty() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStockQty());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/availableDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiPharmacyreportcontrollerAvailabledepartmenttypes() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getAvailableDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/currentDateTime")
    public ResponseEntity<Date> apiPharmacyreportcontrollerCurrentdatetime() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDateTime());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoStockConsumptionRetailTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtostockconsumptionretailtotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoStockConsumptionRetailTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/expiryReportType")
    public ResponseEntity<String> apiPharmacyreportcontrollerExpiryreporttype() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getExpiryReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/movementDateRange")
    public ResponseEntity<String> apiPharmacyreportcontrollerMovementdaterange() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMovementDateRange());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyReportController/navigateToDirectPurchaseSummeryReport")
    public ResponseEntity<Void> apiPharmacyreportcontrollerNavigatetodirectpurchasesummeryreport() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.navigateToDirectPurchaseSummeryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/totalPurchaseValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalpurchasevalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/stockLedgerReportType")
    public ResponseEntity<String> apiPharmacyreportcontrollerStockledgerreporttype() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStockLedgerReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoStockConsumptionCostTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtostockconsumptioncosttotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoStockConsumptionCostTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/calAllOutTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerCalallouttotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCalAllOutTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/totalRetailValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerTotalretailvalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRetailValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoOpDrugReturnTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtoopdrugreturntotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoOpDrugReturnTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/stockLedgerDtos")
    public ResponseEntity<List<PharmacyReportControllerStockLedgerDtosView>> apiPharmacyreportcontrollerStockledgerdtos() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<StockLedgerDTO> legacyItems = bean.getStockLedgerDtos();
        boolean g850 = gates.g850();
        boolean g851 = gates.g851();
        boolean g852 = gates.g852();
        boolean g853 = gates.g853();
        boolean g854 = gates.g854();
        boolean g855 = gates.g855();
        boolean g856 = gates.g856();
        boolean g857 = gates.g857();
        boolean g858 = gates.g858();
        boolean g859 = gates.g859();
        boolean g860 = gates.g860();
        boolean g861 = gates.g861();
        boolean g862 = gates.g862();
        boolean g863 = gates.g863();
        boolean g864 = gates.g864();
        boolean g865 = gates.g865();
        boolean g866 = gates.g866();
        boolean g867 = gates.g867();
        boolean g868 = gates.g868();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerStockLedgerDtosView(legacyItem, g850, g851, g852, g853, g854, g855, g856, g857, g858, g859, g860, g861, g862, g863, g864, g865, g866, g867, g868)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerStockLedgerDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) Double batchCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) String batchNo, @JsonInclude(JsonInclude.Include.NON_NULL) String billDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) String categoryName, @JsonInclude(JsonInclude.Include.NON_NULL) String createdAt, @JsonInclude(JsonInclude.Include.NON_NULL) String dateOfExpire, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentName, @JsonInclude(JsonInclude.Include.NON_NULL) String documentTypeLabel, @JsonInclude(JsonInclude.Include.NON_NULL) String dosageFormName, @JsonInclude(JsonInclude.Include.NON_NULL) String fromDepartmentName, @JsonInclude(JsonInclude.Include.NON_NULL) Double instituionBatchQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionBatchStockValueAtCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionBatchStockValueAtPurchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionBatchStockValueAtSaleRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionItemStock, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionItemStockValueAtCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionItemStockValueAtPurchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double institutionItemStockValueAtSaleRate, @JsonInclude(JsonInclude.Include.NON_NULL) String itemCode, @JsonInclude(JsonInclude.Include.NON_NULL) String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double itemStock, @JsonInclude(JsonInclude.Include.NON_NULL) Double itemStockValueAtCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double itemStockValueAtPurchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double itemStockValueAtSaleRate, @JsonInclude(JsonInclude.Include.NON_NULL) String measurementUnitName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockCostValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockInQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockOutQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockPurchaseValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockSaleValue, @JsonInclude(JsonInclude.Include.NON_NULL) String toStoreOrBillDepartment, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalBatchQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalBatchStockValueAtCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalBatchStockValueAtPurchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalBatchStockValueAtSaleRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalItemStock, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalItemStockValueAtCostRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalItemStockValueAtPurchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalItemStockValueAtSaleRate, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean transThisIsStockIn) {}

    private static PharmacyReportControllerStockLedgerDtosView toPharmacyReportControllerStockLedgerDtosView(StockLedgerDTO source, boolean g850, boolean g851, boolean g852, boolean g853, boolean g854, boolean g855, boolean g856, boolean g857, boolean g858, boolean g859, boolean g860, boolean g861, boolean g862, boolean g863, boolean g864, boolean g865, boolean g866, boolean g867, boolean g868) {
        return source == null ? null : new PharmacyReportControllerStockLedgerDtosView(g853 ? (source.getBatchCostRate()) : null, g850 ? (source.getBatchNo()) : null, g851 ? (source.getBillDeptId()) : null, g852 ? (source.getCategoryName()) : null, g866 ? (source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt())) : null, g857 ? (source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire())) : null, g854 ? (source.getDepartmentName()) : null, g855 ? (source.getDocumentTypeLabel()) : null, g856 ? (source.getDosageFormName()) : null, g858 ? (source.getFromDepartmentName()) : null, null, null, null, null, null, null, null, null, g859 ? (source.getItemCode()) : null, g861 ? (source.getItemName()) : null, null, null, null, null, g868 ? (source.getMeasurementUnitName()) : null, g862 ? (source.getPurchaseRate()) : null, g860 ? (source.getRetailRate()) : null, null, g863 ? (source.getStockInQty()) : null, g864 ? (source.getStockOutQty()) : null, null, null, null, g865 ? (source.getToStoreOrBillDepartment()) : null, null, null, null, null, null, null, null, null, g867 ? (source.getTransThisIsStockIn()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/opDrugReturnRowDtos")
    public ResponseEntity<List<PharmacyReportControllerOpDrugReturnRowDtosView>> apiPharmacyreportcontrollerOpdrugreturnrowdtos() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        List<OpDrugReturnRowDto> legacyItems = bean.getOpDrugReturnRowDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReportControllerOpDrugReturnRowDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReportControllerOpDrugReturnRowDtosView(Long billId, Long billItemId, BillTypeAtomic billTypeAtomic, Double costRate, Double costValue, String createdAt, String deptId, Double discount, String itemCode, String itemName, Double mrpRate, Double mrpValue, PaymentMethod paymentMethod, Double purchaseRate, Double purchaseValue, Double qty, String referenceBillDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) Long referenceBillId, Double total) {}

    private static PharmacyReportControllerOpDrugReturnRowDtosView toPharmacyReportControllerOpDrugReturnRowDtosView(OpDrugReturnRowDto source) {
        return source == null ? null : new PharmacyReportControllerOpDrugReturnRowDtosView(source.getBillId(), source.getBillItemId(), source.getBillTypeAtomic(), source.getCostRate(), source.getCostValue(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getDiscount(), source.getItemCode(), source.getItemName(), source.getMrpRate(), source.getMrpValue(), source.getPaymentMethod(), source.getPurchaseRate(), source.getPurchaseValue(), source.getQty(), source.getReferenceBillDeptId(), null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoOpDrugReturnCostTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtoopdrugreturncosttotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoOpDrugReturnCostTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReportController/stockCostValue")
    public ResponseEntity<Double> apiPharmacyreportcontrollerStockcostvalue() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStockCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/toDate")
    public ResponseEntity<Date> apiPharmacyreportcontrollerTodate() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/selectedDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiPharmacyreportcontrollerSelecteddepartmenttypes() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        bean.initExpiryReportDefaults();
        return ResponseEntity.ok(bean.getSelectedDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PharmacyReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReportController/dtoOpDrugReturnPurchaseTotal")
    public ResponseEntity<Double> apiPharmacyreportcontrollerDtoopdrugreturnpurchasetotal() {
        PharmacyReportController bean = pharmacyReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDtoOpDrugReturnPurchaseTotal());
    }
}
