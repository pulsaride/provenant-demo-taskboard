package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ReportsStockVariant;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.StockVarientBillItem;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhReportsStockVariantEndpoints {

    private final ObjectProvider<ReportsStockVariant> reportsStockVariantProvider;

    public RhReportsStockVariantEndpoints(ObjectProvider<ReportsStockVariant> reportsStockVariantProvider) {
        this.reportsStockVariantProvider = reportsStockVariantProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStockVariant/fillCategoryStocksAfter")
    public ResponseEntity<Void> apiReportsstockvariantFillcategorystocksafter() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        bean.fillCategoryStocksAfter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/recordedBill")
    public ResponseEntity<ReportsStockVariantRecordedBillView> apiReportsstockvariantRecordedbill() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        return ResponseEntity.ok(toReportsStockVariantRecordedBillView(bean.getRecordedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockVariantRecordedBillView(String createdAt, double total) {}

    private static ReportsStockVariantRecordedBillView toReportsStockVariantRecordedBillView(Bill source) {
        return source == null ? null : new ReportsStockVariantRecordedBillView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/recordedBillAfter")
    public ResponseEntity<ReportsStockVariantRecordedBillAfterView> apiReportsstockvariantRecordedbillafter() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        return ResponseEntity.ok(toReportsStockVariantRecordedBillAfterView(bean.getRecordedBillAfter()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockVariantRecordedBillAfterView(String createdAt, double netTotal, double total) {}

    private static ReportsStockVariantRecordedBillAfterView toReportsStockVariantRecordedBillAfterView(Bill source) {
        return source == null ? null : new ReportsStockVariantRecordedBillAfterView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getNetTotal(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStockVariant/saveRecordAfter")
    public ResponseEntity<Void> apiReportsstockvariantSaverecordafter() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        bean.saveRecordAfter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/recordsAfter")
    public ResponseEntity<List<ReportsStockVariantRecordsAfterView>> apiReportsstockvariantRecordsafter() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        List<StockVarientBillItem> legacyItems = bean.getRecordsAfter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsStockVariantRecordsAfterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockVariantRecordsAfterView(ReportsStockVariantRecordsAfterItemView item, double purchaseRate, ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView referenceStockVariantBillItem, double systemStock) {}

    private static ReportsStockVariantRecordsAfterView toReportsStockVariantRecordsAfterView(StockVarientBillItem source) {
        return source == null ? null : new ReportsStockVariantRecordsAfterView(source.getItem() == null ? null : toReportsStockVariantRecordsAfterItemView(source.getItem()), source.getPurchaseRate(), source.getReferenceStockVariantBillItem() == null ? null : toReportsStockVariantRecordsAfterReferenceStockVariantBillItemView(source.getReferenceStockVariantBillItem()), source.getSystemStock());
    }

    public record ReportsStockVariantRecordsAfterItemView(String name) {}

    private static ReportsStockVariantRecordsAfterItemView toReportsStockVariantRecordsAfterItemView(Item source) {
        return source == null ? null : new ReportsStockVariantRecordsAfterItemView(source.getName());
    }

    public record ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView(double purchaseRate, double systemStock) {}

    private static ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView toReportsStockVariantRecordsAfterReferenceStockVariantBillItemView(StockVarientBillItem source) {
        return source == null ? null : new ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView(source.getPurchaseRate(), source.getSystemStock());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/systemStockValueAfter")
    public ResponseEntity<Double> apiReportsstockvariantSystemstockvalueafter() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        return ResponseEntity.ok(bean.getSystemStockValueAfter());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/systemStockValue")
    public ResponseEntity<Double> apiReportsstockvariantSystemstockvalue() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        return ResponseEntity.ok(bean.getSystemStockValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStockVariant (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStockVariant/records")
    public ResponseEntity<List<ReportsStockVariantRecordsView>> apiReportsstockvariantRecords() {
        ReportsStockVariant bean = reportsStockVariantProvider.getObject();
        List<StockVarientBillItem> legacyItems = bean.getRecords();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsStockVariantRecordsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockVariantRecordsView(ReportsStockVariantRecordsItemView item, double purchaseRate, double systemStock) {}

    private static ReportsStockVariantRecordsView toReportsStockVariantRecordsView(StockVarientBillItem source) {
        return source == null ? null : new ReportsStockVariantRecordsView(source.getItem() == null ? null : toReportsStockVariantRecordsItemView(source.getItem()), source.getPurchaseRate(), source.getSystemStock());
    }

    public record ReportsStockVariantRecordsItemView(String name) {}

    private static ReportsStockVariantRecordsItemView toReportsStockVariantRecordsItemView(Item source) {
        return source == null ? null : new ReportsStockVariantRecordsItemView(source.getName());
    }
}
