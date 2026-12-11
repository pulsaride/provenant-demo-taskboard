package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreSaleReport;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacyPaymetMethodSummery;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacySummery;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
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
public class RhStoreSaleReportEndpoints {

    private final ObjectProvider<StoreSaleReport> storeSaleReportProvider;

    public RhStoreSaleReportEndpoints(ObjectProvider<StoreSaleReport> storeSaleReportProvider) {
        this.storeSaleReportProvider = storeSaleReportProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/grantCreditTotal")
    public ResponseEntity<Double> apiStoresalereportGrantcredittotal() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCreditTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/grantDiscount")
    public ResponseEntity<Double> apiStoresalereportGrantdiscount() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getGrantDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/grantNetTotal")
    public ResponseEntity<Double> apiStoresalereportGrantnettotal() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getGrantNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/grantCardTotal")
    public ResponseEntity<Double> apiStoresalereportGrantcardtotal() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCardTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/billedSummery")
    public ResponseEntity<StoreSaleReportBilledSummeryView> apiStoresalereportBilledsummery() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(toStoreSaleReportBilledSummeryView(bean.getBilledSummery()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreSaleReportBilledSummeryView(Double billedTotal, List<StoreSaleReportBilledSummeryBillsView> bills, Double cancelledTotal, Double refundedTotal) {}

    private static StoreSaleReportBilledSummeryView toStoreSaleReportBilledSummeryView(PharmacySummery source) {
        return source == null ? null : new StoreSaleReportBilledSummeryView(source.getBilledTotal(), source.getBills() == null ? null : source.getBills().stream().map(item -> toStoreSaleReportBilledSummeryBillsView(item)).toList(), source.getCancelledTotal(), source.getRefundedTotal());
    }

    public record StoreSaleReportBilledSummeryBillsView(String string, Double value1, Double value2, Double value3) {}

    private static StoreSaleReportBilledSummeryBillsView toStoreSaleReportBilledSummeryBillsView(String1Value3 source) {
        return source == null ? null : new StoreSaleReportBilledSummeryBillsView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/billedPaymentSummery")
    public ResponseEntity<StoreSaleReportBilledPaymentSummeryView> apiStoresalereportBilledpaymentsummery() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(toStoreSaleReportBilledPaymentSummeryView(bean.getBilledPaymentSummery()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreSaleReportBilledPaymentSummeryView(List<StoreSaleReportBilledPaymentSummeryBillsView> bills, double cardTotal, double cashTotal, double creditTotal) {}

    private static StoreSaleReportBilledPaymentSummeryView toStoreSaleReportBilledPaymentSummeryView(PharmacyPaymetMethodSummery source) {
        return source == null ? null : new StoreSaleReportBilledPaymentSummeryView(source.getBills() == null ? null : source.getBills().stream().map(item -> toStoreSaleReportBilledPaymentSummeryBillsView(item)).toList(), source.getCardTotal(), source.getCashTotal(), source.getCreditTotal());
    }

    public record StoreSaleReportBilledPaymentSummeryBillsView(String string, double value1, double value2, double value3, double value4) {}

    private static StoreSaleReportBilledPaymentSummeryBillsView toStoreSaleReportBilledPaymentSummeryBillsView(String2Value4 source) {
        return source == null ? null : new StoreSaleReportBilledPaymentSummeryBillsView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeSaleReport/makeNull")
    public ResponseEntity<Void> apiStoresalereportMakenull() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/grantCashTotal")
    public ResponseEntity<Double> apiStoresalereportGrantcashtotal() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getGrantCashTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/fromDate")
    public ResponseEntity<Date> apiStoresalereportFromdate() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreSaleReport (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/storeSaleReport/toDate")
    public ResponseEntity<Date> apiStoresalereportTodate() {
        StoreSaleReport bean = storeSaleReportProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
