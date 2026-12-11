package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.InpatientDirectIssueNativeSqlController;
import com.divudi.domain.core.data.dto.BillItemData;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.Bill;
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
public class RhInpatientDirectIssueNativeSqlControllerEndpoints {

    private final ObjectProvider<InpatientDirectIssueNativeSqlController> inpatientDirectIssueNativeSqlControllerProvider;

    public RhInpatientDirectIssueNativeSqlControllerEndpoints(ObjectProvider<InpatientDirectIssueNativeSqlController> inpatientDirectIssueNativeSqlControllerProvider) {
        this.inpatientDirectIssueNativeSqlControllerProvider = inpatientDirectIssueNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientDirectIssueNativeSqlController/itemDataForSubstitution")
    public ResponseEntity<InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView> apiInpatientdirectissuenativesqlcontrollerItemdataforsubstitution() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toInpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView(String itemName) {}

    private static InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView toInpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView(source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inpatientDirectIssueNativeSqlController/resetAll")
    public ResponseEntity<Void> apiInpatientdirectissuenativesqlcontrollerResetall() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientDirectIssueNativeSqlController/replaceSelectedSubstitute")
    public ResponseEntity<Void> apiInpatientdirectissuenativesqlcontrollerReplaceselectedsubstitute() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        bean.replaceSelectedSubstitute();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientDirectIssueNativeSqlController/marginTotal")
    public ResponseEntity<Double> apiInpatientdirectissuenativesqlcontrollerMargintotal() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMarginTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientDirectIssueNativeSqlController/qty")
    public ResponseEntity<Double> apiInpatientdirectissuenativesqlcontrollerQty() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientDirectIssueNativeSqlController/substituteStocks")
    public ResponseEntity<List<InpatientDirectIssueNativeSqlControllerSubstituteStocksView>> apiInpatientdirectissuenativesqlcontrollerSubstitutestocks() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        List<StockDTO> legacyItems = bean.getSubstituteStocks();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInpatientDirectIssueNativeSqlControllerSubstituteStocksView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientDirectIssueNativeSqlControllerSubstituteStocksView(String code, String dateOfExpire, String itemName, Double retailRate, Long stockId, Double stockQty) {}

    private static InpatientDirectIssueNativeSqlControllerSubstituteStocksView toInpatientDirectIssueNativeSqlControllerSubstituteStocksView(StockDTO source) {
        return source == null ? null : new InpatientDirectIssueNativeSqlControllerSubstituteStocksView(source.getCode(), source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()), source.getItemName(), source.getRetailRate(), source.getStockId(), source.getStockQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.InpatientDirectIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientDirectIssueNativeSqlController/preBill")
    public ResponseEntity<InpatientDirectIssueNativeSqlControllerPreBillView> apiInpatientdirectissuenativesqlcontrollerPrebill() {
        InpatientDirectIssueNativeSqlController bean = inpatientDirectIssueNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toInpatientDirectIssueNativeSqlControllerPreBillView(bean.getPreBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientDirectIssueNativeSqlControllerPreBillView(double discount, double netTotal, double total) {}

    private static InpatientDirectIssueNativeSqlControllerPreBillView toInpatientDirectIssueNativeSqlControllerPreBillView(Bill source) {
        return source == null ? null : new InpatientDirectIssueNativeSqlControllerPreBillView(source.getDiscount(), source.getNetTotal(), source.getTotal());
    }
}
