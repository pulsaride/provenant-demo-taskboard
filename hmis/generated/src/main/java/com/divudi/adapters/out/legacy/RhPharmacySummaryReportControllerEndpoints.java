package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySummaryReportController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ReportViewType;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySummaryReportControllerEndpoints {

    private final ObjectProvider<PharmacySummaryReportController> pharmacySummaryReportControllerProvider;

    public RhPharmacySummaryReportControllerEndpoints(ObjectProvider<PharmacySummaryReportController> pharmacySummaryReportControllerProvider) {
        this.pharmacySummaryReportControllerProvider = pharmacySummaryReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/reportViewType")
    public ResponseEntity<ReportViewType> apiPharmacysummaryreportcontrollerReportviewtype() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportViewType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/toDate")
    public ResponseEntity<Date> apiPharmacysummaryreportcontrollerTodate() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToPharmacyIncomeAndCostReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetopharmacyincomeandcostreport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToPharmacyIncomeAndCostReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToAllItemMovementSummary")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetoallitemmovementsummary() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToAllItemMovementSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/netTotal")
    public ResponseEntity<Double> apiPharmacysummaryreportcontrollerNettotal() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToBillTypeIncome")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetobilltypeincome() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToBillTypeIncome();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetopharmacymovementoutbysaleissueandconsumptionwithcurrentstockreport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/discount")
    public ResponseEntity<Double> apiPharmacysummaryreportcontrollerDiscount() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToPharmacyProcurementReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetopharmacyprocurementreport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToPharmacyProcurementReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerAddfinancialdetailsforpharmacypurchaseordersfrombillitemdata() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/pharmacyMovementOutBillTypes")
    public ResponseEntity<List<BillTypeAtomic>> apiPharmacysummaryreportcontrollerPharmacymovementoutbilltypes() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyMovementOutBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToPharmacyIncomeReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetopharmacyincomereport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToPharmacyIncomeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/fromDate")
    public ResponseEntity<Date> apiPharmacysummaryreportcontrollerFromdate() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/addFinancialDetailsForPharmacySaleBillsFromBillItemData")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerAddfinancialdetailsforpharmacysalebillsfrombillitemdata() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.addFinancialDetailsForPharmacySaleBillsFromBillItemData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/bundleReport")
    public ResponseEntity<PharmacySummaryReportControllerBundleReportView> apiPharmacysummaryreportcontrollerBundlereport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacySummaryReportControllerBundleReportView(bean.getBundleReport()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySummaryReportControllerBundleReportView(Double discount, Double grossTotal, List<PharmacySummaryReportControllerBundleReportReportTemplateRowsView> reportTemplateRows, Double total) {}

    private static PharmacySummaryReportControllerBundleReportView toPharmacySummaryReportControllerBundleReportView(ReportTemplateRowBundle source) {
        return source == null ? null : new PharmacySummaryReportControllerBundleReportView(source.getDiscount(), source.getGrossTotal(), source.getReportTemplateRows() == null ? null : source.getReportTemplateRows().stream().map(item -> toPharmacySummaryReportControllerBundleReportReportTemplateRowsView(item)).toList(), source.getTotal());
    }

    public record PharmacySummaryReportControllerBundleReportReportTemplateRowsView(BillClassType billClassType, BillType billType, BillTypeAtomic billTypeAtomic, Double discount, Double grossTotal, Double total) {}

    private static PharmacySummaryReportControllerBundleReportReportTemplateRowsView toPharmacySummaryReportControllerBundleReportReportTemplateRowsView(ReportTemplateRow source) {
        return source == null ? null : new PharmacySummaryReportControllerBundleReportReportTemplateRowsView(source.getBillClassType(), source.getBillType(), source.getBillTypeAtomic(), source.getDiscount(), source.getGrossTotal(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySummaryReportController/navigateToF9bReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetof9breport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToF9bReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/billType")
    public ResponseEntity<BillType> apiPharmacysummaryreportcontrollerBilltype() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/reportViewTypes")
    public ResponseEntity<List<Map<String, String>>> apiPharmacysummaryreportcontrollerReportviewtypes() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        var optionSource = bean.getReportViewTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/billTypeAtomic")
    public ResponseEntity<BillTypeAtomic> apiPharmacysummaryreportcontrollerBilltypeatomic() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypeAtomic());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/billClassType")
    public ResponseEntity<BillClassType> apiPharmacysummaryreportcontrollerBillclasstype() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillClassType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacySummaryReportController/navigateToDailyStockValuesReport")
    public ResponseEntity<Void> apiPharmacysummaryreportcontrollerNavigatetodailystockvaluesreport() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        bean.navigateToDailyStockValuesReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySummaryReportController/total")
    public ResponseEntity<Double> apiPharmacysummaryreportcontrollerTotal() {
        PharmacySummaryReportController bean = pharmacySummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }
}
