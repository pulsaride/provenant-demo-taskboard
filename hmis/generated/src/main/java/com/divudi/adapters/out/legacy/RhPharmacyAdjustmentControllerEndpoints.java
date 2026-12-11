package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyAdjustmentController;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhPharmacyAdjustmentControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PharmacyAdjustmentController> pharmacyAdjustmentControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacyAdjustmentControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PharmacyAdjustmentController> pharmacyAdjustmentControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.pharmacyAdjustmentControllerProvider = pharmacyAdjustmentControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/retailRateStockDtos")
    public ResponseEntity<List<PharmacyAdjustmentControllerRetailRateStockDtosView>> apiPharmacyadjustmentcontrollerRetailratestockdtos() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        List<StockDTO> legacyItems = bean.getRetailRateStockDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyAdjustmentControllerRetailRateStockDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyAdjustmentControllerRetailRateStockDtosView(String batchNo, Double costRate, String dateOfExpire, Double newRetailRate, Double purchaseRate, Double retailRate, Double stockQty, Double wholesaleRate) {}

    private static PharmacyAdjustmentControllerRetailRateStockDtosView toPharmacyAdjustmentControllerRetailRateStockDtosView(StockDTO source) {
        return source == null ? null : new PharmacyAdjustmentControllerRetailRateStockDtosView(source.getBatchNo(), source.getCostRate(), source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()), source.getNewRetailRate(), source.getPurchaseRate(), source.getRetailRate(), source.getStockQty(), source.getWholesaleRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/costRateStockDtos")
    public ResponseEntity<List<PharmacyAdjustmentControllerCostRateStockDtosView>> apiPharmacyadjustmentcontrollerCostratestockdtos() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        List<StockDTO> legacyItems = bean.getCostRateStockDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyAdjustmentControllerCostRateStockDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyAdjustmentControllerCostRateStockDtosView(String batchNo, Double costRate, String dateOfExpire, Double newCostRate, Double purchaseRate, Double retailRate, Double stockQty, Double wholesaleRate) {}

    private static PharmacyAdjustmentControllerCostRateStockDtosView toPharmacyAdjustmentControllerCostRateStockDtosView(StockDTO source) {
        return source == null ? null : new PharmacyAdjustmentControllerCostRateStockDtosView(source.getBatchNo(), source.getCostRate(), source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()), source.getNewCostRate(), source.getPurchaseRate(), source.getRetailRate(), source.getStockQty(), source.getWholesaleRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/selectedStockDto")
    public ResponseEntity<PharmacyAdjustmentControllerSelectedStockDtoView> apiPharmacyadjustmentcontrollerSelectedstockdto() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyAdjustmentControllerSelectedStockDtoView(bean.getSelectedStockDto(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyAdjustmentControllerSelectedStockDtoView(@JsonInclude(JsonInclude.Include.NON_NULL) String code, @JsonInclude(JsonInclude.Include.NON_NULL) Double costRate, @JsonInclude(JsonInclude.Include.NON_NULL) String dateOfExpire, Long itemBatchId, @JsonInclude(JsonInclude.Include.NON_NULL) String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, Long stockId, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double wholesaleRate) {}

    private static PharmacyAdjustmentControllerSelectedStockDtoView toPharmacyAdjustmentControllerSelectedStockDtoView(StockDTO source, ApplicationGates gates) {
        return source == null ? null : new PharmacyAdjustmentControllerSelectedStockDtoView(gates.g1064() ? (source.getCode()) : null, gates.g1064() ? (source.getCostRate()) : null, gates.g1064() ? (source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire())) : null, source.getItemBatchId(), gates.g1064() ? (source.getItemName()) : null, gates.g1064() ? (source.getPurchaseRate()) : null, gates.g1064() ? (source.getRetailRate()) : null, source.getStockId(), gates.g1064() ? (source.getStockQty()) : null, gates.g1064() ? (source.getWholesaleRate()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/approvedRequestsFromDate")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerApprovedrequestsfromdate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getApprovedRequestsFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/fromDate")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerFromdate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchWholesaleRate")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerNewbatchwholesalerate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchWholesaleRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/toDate")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerTodate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyAdjustmentController/navigateToViewReportOnItemviceAdjustments")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerNavigatetoviewreportonitemviceadjustments() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        bean.navigateToViewReportOnItemviceAdjustments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyAdjustmentController/transferAllDepartmentStockAsAdjustment")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerTransferalldepartmentstockasadjustment(@RequestBody PharmacyAdjustmentControllerTransferAllDepartmentStockAsAdjustmentRequest body) {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDepartment(convertedToDepartment);
        bean.transferAllDepartmentStockAsAdjustment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyAdjustmentControllerTransferAllDepartmentStockAsAdjustmentRequest(String fromDepartment, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/comment")
    public ResponseEntity<String> apiPharmacyadjustmentcontrollerComment() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchExpiry")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerNewbatchexpiry() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchExpiry());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyAdjustmentController/makeNull")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerMakenull() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyAdjustmentController/fillDepartmentAdjustmentByBillItem")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerFilldepartmentadjustmentbybillitem(@RequestBody PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest body) {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.fillDepartmentAdjustmentByBillItem();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest(String fromDate, String fromDepartment, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchRetailRate")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerNewbatchretailrate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchRetailRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/manualAdjust")
    public ResponseEntity<Boolean> apiPharmacyadjustmentcontrollerManualadjust() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.isManualAdjust());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyAdjustmentController/fillAmpStocks")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerFillampstocks() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        bean.fillAmpStocks();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/approvedRequestsToDate")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerApprovedrequeststodate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getApprovedRequestsToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchPurchaseRate")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerNewbatchpurchaserate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchPurchaseRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/qty")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerQty() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/wsr")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerWsr() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWsr());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyAdjustmentController/prepareForNewBatchCreation")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerPreparefornewbatchcreation() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        bean.prepareForNewBatchCreation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyAdjustmentController/fillExpiryDateAdjustmentReport")
    public ResponseEntity<Void> apiPharmacyadjustmentcontrollerFillexpirydateadjustmentreport(@RequestBody PharmacyAdjustmentControllerFillExpiryDateAdjustmentReportRequest body) {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.fillExpiryDateAdjustmentReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyAdjustmentControllerFillExpiryDateAdjustmentReportRequest(String fromDate, String fromDepartment, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyAdjustmentController/exDate")
    public ResponseEntity<Date> apiPharmacyadjustmentcontrollerExdate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchNo")
    public ResponseEntity<String> apiPharmacyadjustmentcontrollerNewbatchno() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchNo());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/total")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerTotal() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyAdjustmentController/newBatchCostRate")
    public ResponseEntity<Double> apiPharmacyadjustmentcontrollerNewbatchcostrate() {
        PharmacyAdjustmentController bean = pharmacyAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewBatchCostRate());
    }
}
