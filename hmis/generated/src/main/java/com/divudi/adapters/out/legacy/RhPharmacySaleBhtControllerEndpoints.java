package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController.BhtIssueStockReportRow;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController.DischargeConversionRow;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPharmacySaleBhtControllerEndpoints {

    private final ObjectProvider<PharmacySaleBhtController> pharmacySaleBhtControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacySaleBhtControllerEndpoints(ObjectProvider<PharmacySaleBhtController> pharmacySaleBhtControllerProvider, ApplicationGates gates) {
        this.pharmacySaleBhtControllerProvider = pharmacySaleBhtControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacySaleBhtController/resetAllForDischargeIssue")
    public ResponseEntity<Void> apiPharmacysalebhtcontrollerResetallfordischargeissue() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        bean.resetAllForDischargeIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacySaleBhtController/navigateToIssueMedicinesDirectlyForBhtRequest")
    public ResponseEntity<Void> apiPharmacysalebhtcontrollerNavigatetoissuemedicinesdirectlyforbhtrequest() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        bean.navigateToIssueMedicinesDirectlyForBhtRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/bhtIssueStockReport")
    public ResponseEntity<List<PharmacySaleBhtControllerBhtIssueStockReportView>> apiPharmacysalebhtcontrollerBhtissuestockreport() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        List<BhtIssueStockReportRow> legacyItems = bean.getBhtIssueStockReport();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleBhtControllerBhtIssueStockReportView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleBhtControllerBhtIssueStockReportView(Double issuedQty, String message, String requestedItemName, Double requestedQty, String severity, String statusLabel) {}

    private static PharmacySaleBhtControllerBhtIssueStockReportView toPharmacySaleBhtControllerBhtIssueStockReportView(BhtIssueStockReportRow source) {
        return source == null ? null : new PharmacySaleBhtControllerBhtIssueStockReportView(source.getIssuedQty(), source.getMessage(), source.getRequestedItemName(), source.getRequestedQty(), source.getSeverity(), source.getStatusLabel());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/billItemDiscountTotal")
    public ResponseEntity<Double> apiPharmacysalebhtcontrollerBillitemdiscounttotal() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacySaleBhtController/resetAll")
    public ResponseEntity<Void> apiPharmacysalebhtcontrollerResetall() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/billItemGrossTotal")
    public ResponseEntity<Double> apiPharmacysalebhtcontrollerBillitemgrosstotal() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemGrossTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/billItemMarginTotal")
    public ResponseEntity<Double> apiPharmacysalebhtcontrollerBillitemmargintotal() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemMarginTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/dischargeConversionReport")
    public ResponseEntity<List<PharmacySaleBhtControllerDischargeConversionReportView>> apiPharmacysalebhtcontrollerDischargeconversionreport() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        List<DischargeConversionRow> legacyItems = bean.getDischargeConversionReport();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleBhtControllerDischargeConversionReportView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleBhtControllerDischargeConversionReportView(Double issuedQty, String message, String prescribedText, Double requiredQty, String resolvedItemName, String severity, String statusLabel) {}

    private static PharmacySaleBhtControllerDischargeConversionReportView toPharmacySaleBhtControllerDischargeConversionReportView(DischargeConversionRow source) {
        return source == null ? null : new PharmacySaleBhtControllerDischargeConversionReportView(source.getIssuedQty(), source.getMessage(), source.getPrescribedText(), source.getRequiredQty(), source.getResolvedItemName(), source.getSeverity(), source.getStatusLabel());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/billItemTotal")
    public ResponseEntity<Double> apiPharmacysalebhtcontrollerBillitemtotal() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/qty")
    public ResponseEntity<Double> apiPharmacysalebhtcontrollerQty() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleBhtController/substituteStocks")
    public ResponseEntity<List<PharmacySaleBhtControllerSubstituteStocksView>> apiPharmacysalebhtcontrollerSubstitutestocks() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        List<StockDTO> legacyItems = bean.getSubstituteStocks();
        boolean g348 = gates.g348();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacySaleBhtControllerSubstituteStocksView(legacyItem, g348)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleBhtControllerSubstituteStocksView(String batchNo, String dateOfExpire, Long id, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, Double stockQty) {}

    private static PharmacySaleBhtControllerSubstituteStocksView toPharmacySaleBhtControllerSubstituteStocksView(StockDTO source, boolean g348) {
        return source == null ? null : new PharmacySaleBhtControllerSubstituteStocksView(source.getBatchNo(), source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()), source.getId(), source.getItemName(), g348 ? (source.getPurchaseRate()) : null, g348 ? (source.getRetailRate()) : null, source.getStockQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleBhtController/makeNull")
    public ResponseEntity<Void> apiPharmacysalebhtcontrollerMakenull() {
        PharmacySaleBhtController bean = pharmacySaleBhtControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
