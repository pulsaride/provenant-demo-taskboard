package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyStockTakeController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyStockTakeController.VarianceDetailedRow;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyStockTakeController.VarianceRow;
import com.divudi.domain.core.data.dto.StockTakeUnmatchedRowDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPharmacyStockTakeControllerEndpoints {

    private final ObjectProvider<PharmacyStockTakeController> pharmacyStockTakeControllerProvider;

    public RhPharmacyStockTakeControllerEndpoints(ObjectProvider<PharmacyStockTakeController> pharmacyStockTakeControllerProvider) {
        this.pharmacyStockTakeControllerProvider = pharmacyStockTakeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceRows")
    public ResponseEntity<List<PharmacyStockTakeControllerVarianceRowsView>> apiPharmacystocktakecontrollerVariancerows() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        List<VarianceRow> legacyItems = bean.getVarianceRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyStockTakeControllerVarianceRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyStockTakeControllerVarianceRowsView(boolean addedDuringStockTake, String batchNo, Long billItemId, String category, String code, Double costRate, String dosageForm, Double initialQty, String itemName, Double purchaseRate, Double retailRate, String source, Double sumVariance) {}

    private static PharmacyStockTakeControllerVarianceRowsView toPharmacyStockTakeControllerVarianceRowsView(VarianceRow source) {
        return source == null ? null : new PharmacyStockTakeControllerVarianceRowsView(source.isAddedDuringStockTake(), source.getBatchNo(), source.getBillItemId(), source.getCategory(), source.getCode(), source.getCostRate(), source.getDosageForm(), source.getInitialQty(), source.getItemName(), source.getPurchaseRate(), source.getRetailRate(), source.getSource(), source.getSumVariance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockTakeController/zeroStockBatchLimit")
    public ResponseEntity<Integer> apiPharmacystocktakecontrollerZerostockbatchlimit() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getZeroStockBatchLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtPurchaseRate")
    public ResponseEntity<Double> apiPharmacystocktakecontrollerVariancedetailedtotalvaluevarianceatpurchaserate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVarianceDetailedTotalValueVarianceAtPurchaseRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyStockTakeController/navigateToManageStockTakings")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerNavigatetomanagestocktakings() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.navigateToManageStockTakings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceDetailedRows")
    public ResponseEntity<List<PharmacyStockTakeControllerVarianceDetailedRowsView>> apiPharmacystocktakecontrollerVariancedetailedrows() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        List<VarianceDetailedRow> legacyItems = bean.getVarianceDetailedRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyStockTakeControllerVarianceDetailedRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyStockTakeControllerVarianceDetailedRowsView(boolean addedDuringStockTake, String batchNo, String category, String code, Double costRate, String dosageForm, String itemName, Double purchaseRate, Double qtyAfter, Double qtyBefore, Double qtyVariance, Double retailRate, String source, Double valueAfterAtCostRate, Double valueAfterAtPurchaseRate, Double valueAfterAtRetailRate, Double valueBeforeAtCostRate, Double valueBeforeAtPurchaseRate, Double valueBeforeAtRetailRate, Double valueVarianceAtCostRate, Double valueVarianceAtPurchaseRate, Double valueVarianceAtRetailRate) {}

    private static PharmacyStockTakeControllerVarianceDetailedRowsView toPharmacyStockTakeControllerVarianceDetailedRowsView(VarianceDetailedRow source) {
        return source == null ? null : new PharmacyStockTakeControllerVarianceDetailedRowsView(source.isAddedDuringStockTake(), source.getBatchNo(), source.getCategory(), source.getCode(), source.getCostRate(), source.getDosageForm(), source.getItemName(), source.getPurchaseRate(), source.getQtyAfter(), source.getQtyBefore(), source.getQtyVariance(), source.getRetailRate(), source.getSource(), source.getValueAfterAtCostRate(), source.getValueAfterAtPurchaseRate(), source.getValueAfterAtRetailRate(), source.getValueBeforeAtCostRate(), source.getValueBeforeAtPurchaseRate(), source.getValueBeforeAtRetailRate(), source.getValueVarianceAtCostRate(), source.getValueVarianceAtPurchaseRate(), source.getValueVarianceAtRetailRate());
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/pharmacyStockTakeController/snapshotCostTotal -> com.divudi.bean.pharmacy.PharmacyStockTakeController.getSnapshotCostTotal)
    @GetMapping("/api/pharmacyStockTakeController/snapshotCostTotal")
    public ResponseEntity<?> apiPharmacystocktakecontrollerSnapshotcosttotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/pharmacyStockTakeController/snapshotCostTotal (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/includeZeroStockBatches")
    public ResponseEntity<Boolean> apiPharmacystocktakecontrollerIncludezerostockbatches() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeZeroStockBatches());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyStockTakeController/parseAndPersistNavigate")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerParseandpersistnavigate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.parseAndPersistNavigate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockTakeController/gotoViewVarianceById")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerGotoviewvariancebyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.gotoViewVarianceById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtCostRate")
    public ResponseEntity<Double> apiPharmacystocktakecontrollerVariancedetailedtotalvaluevarianceatcostrate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVarianceDetailedTotalValueVarianceAtCostRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockTakeController/viewPhysicalCountById")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerViewphysicalcountbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.viewPhysicalCountById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockTakeController/navigateToUploadAdjustmentsById")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerNavigatetouploadadjustmentsbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.navigateToUploadAdjustmentsById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/comments")
    public ResponseEntity<String> apiPharmacystocktakecontrollerComments() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockTakeController/navigateToPendingPhysicalCountApprovals")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerNavigatetopendingphysicalcountapprovals() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.navigateToPendingPhysicalCountApprovals();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockTakeController/fromDate")
    public ResponseEntity<Date> apiPharmacystocktakecontrollerFromdate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/unmatchedRows")
    public ResponseEntity<List<PharmacyStockTakeControllerUnmatchedRowsView>> apiPharmacystocktakecontrollerUnmatchedrows() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        List<StockTakeUnmatchedRowDTO> legacyItems = bean.getUnmatchedRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyStockTakeControllerUnmatchedRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyStockTakeControllerUnmatchedRowsView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean addAsNewBatch, String batchNo, String code, String expiryDate, String itemName, String name, Double quantity, String reason, boolean resolvable, Double retailRate, int rowNo) {}

    private static PharmacyStockTakeControllerUnmatchedRowsView toPharmacyStockTakeControllerUnmatchedRowsView(StockTakeUnmatchedRowDTO source) {
        return source == null ? null : new PharmacyStockTakeControllerUnmatchedRowsView(null, source.getBatchNo(), source.getCode(), source.getExpiryDate() == null ? "" : String.valueOf(source.getExpiryDate()), source.getItemName(), source.getName(), source.getQuantity(), source.getReason(), source.isResolvable(), source.getRetailRate(), source.getRowNo());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyStockTakeController/settleStockCount")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerSettlestockcount() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.settleStockCount();
        return ResponseEntity.noContent().build();
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/pharmacyStockTakeController/snapshotPurchaseTotal -> com.divudi.bean.pharmacy.PharmacyStockTakeController.getSnapshotPurchaseTotal)
    @GetMapping("/api/pharmacyStockTakeController/snapshotPurchaseTotal")
    public ResponseEntity<?> apiPharmacystocktakecontrollerSnapshotpurchasetotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/pharmacyStockTakeController/snapshotPurchaseTotal (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtRetailRate")
    public ResponseEntity<Double> apiPharmacystocktakecontrollerVariancedetailedtotalvaluevarianceatretailrate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVarianceDetailedTotalValueVarianceAtRetailRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockTakeController/toDate")
    public ResponseEntity<Date> apiPharmacystocktakecontrollerTodate() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyStockTakeController/varianceDetailedTotalQtyVariance")
    public ResponseEntity<Double> apiPharmacystocktakecontrollerVariancedetailedtotalqtyvariance() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVarianceDetailedTotalQtyVariance());
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/pharmacyStockTakeController/snapshotRetailTotal -> com.divudi.bean.pharmacy.PharmacyStockTakeController.getSnapshotRetailTotal)
    @GetMapping("/api/pharmacyStockTakeController/snapshotRetailTotal")
    public ResponseEntity<?> apiPharmacystocktakecontrollerSnapshotretailtotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/pharmacyStockTakeController/snapshotRetailTotal (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyStockTakeController/navigateToStartNewStockTaking")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerNavigatetostartnewstocktaking() {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.navigateToStartNewStockTaking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockTakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockTakeController/viewSnapshotById")
    public ResponseEntity<Void> apiPharmacystocktakecontrollerViewsnapshotbyid(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyStockTakeController bean = pharmacyStockTakeControllerProvider.getObject();
        bean.viewSnapshotById(billId);
        return ResponseEntity.noContent().build();
    }
}
