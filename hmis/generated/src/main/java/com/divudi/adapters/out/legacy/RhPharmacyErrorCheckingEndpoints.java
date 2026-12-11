package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyErrorChecking;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.PharmacyBinCardDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyErrorCheckingEndpoints {

    private final ObjectProvider<PharmacyErrorChecking> pharmacyErrorCheckingProvider;
    private final ApplicationGates gates;

    public RhPharmacyErrorCheckingEndpoints(ObjectProvider<PharmacyErrorChecking> pharmacyErrorCheckingProvider, ApplicationGates gates) {
        this.pharmacyErrorCheckingProvider = pharmacyErrorCheckingProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/toDate")
    public ResponseEntity<Date> apiPharmacyerrorcheckingTodate() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/fromDate")
    public ResponseEntity<Date> apiPharmacyerrorcheckingFromdate() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/binCardEntries")
    public ResponseEntity<List<PharmacyErrorCheckingBinCardEntriesView>> apiPharmacyerrorcheckingBincardentries() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        List<PharmacyBinCardDTO> legacyItems = bean.getBinCardEntries();
        boolean g1461 = gates.g1461();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyErrorCheckingBinCardEntriesView(legacyItem, g1461)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyErrorCheckingBinCardEntriesView(String batchNo, @JsonInclude(JsonInclude.Include.NON_NULL) Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) BillType billType, @JsonInclude(JsonInclude.Include.NON_NULL) BillTypeAtomic billTypeAtomic, String createdAt, @JsonInclude(JsonInclude.Include.NON_NULL) Long id, Double itemStock, @JsonInclude(JsonInclude.Include.NON_NULL) Double qty, Double stockQty, double transAbsoluteQtyPlusFreeQty, boolean transThisIsStockIn, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean transThisIsStockOut) {}

    private static PharmacyErrorCheckingBinCardEntriesView toPharmacyErrorCheckingBinCardEntriesView(PharmacyBinCardDTO source, boolean g1461) {
        return source == null ? null : new PharmacyErrorCheckingBinCardEntriesView(source.getBatchNo(), null, null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), g1461 ? (source.getId()) : null, source.getItemStock(), null, source.getStockQty(), source.getTransAbsoluteQtyPlusFreeQty(), source.isTransThisIsStockIn(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/binCardTotalIn")
    public ResponseEntity<Double> apiPharmacyerrorcheckingBincardtotalin() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getBinCardTotalIn());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/calculatedStock")
    public ResponseEntity<Double> apiPharmacyerrorcheckingCalculatedstock() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getCalculatedStock());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/includeArchived")
    public ResponseEntity<Boolean> apiPharmacyerrorcheckingIncludearchived() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeArchived());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyErrorChecking (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyErrorChecking/binCardTotalOut")
    public ResponseEntity<Double> apiPharmacyerrorcheckingBincardtotalout() {
        PharmacyErrorChecking bean = pharmacyErrorCheckingProvider.getObject();
        return ResponseEntity.ok(bean.getBinCardTotalOut());
    }
}
