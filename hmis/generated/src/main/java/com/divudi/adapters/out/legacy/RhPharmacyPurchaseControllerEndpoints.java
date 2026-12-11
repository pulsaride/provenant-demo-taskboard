package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPurchaseController;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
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
public class RhPharmacyPurchaseControllerEndpoints {

    private final ObjectProvider<PharmacyPurchaseController> pharmacyPurchaseControllerProvider;

    public RhPharmacyPurchaseControllerEndpoints(ObjectProvider<PharmacyPurchaseController> pharmacyPurchaseControllerProvider) {
        this.pharmacyPurchaseControllerProvider = pharmacyPurchaseControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyPurchaseController/calculatePurchaseRateAndWholesaleRateFromRetailRate")
    public ResponseEntity<Void> apiPharmacypurchasecontrollerCalculatepurchaserateandwholesaleratefromretailrate() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        bean.calculatePurchaseRateAndWholesaleRateFromRetailRate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyPurchaseController/fromDate")
    public ResponseEntity<Date> apiPharmacypurchasecontrollerFromdate() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyPurchaseController/warningMessage")
    public ResponseEntity<String> apiPharmacypurchasecontrollerWarningmessage() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWarningMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyPurchaseController/reportType")
    public ResponseEntity<ReportViewType> apiPharmacypurchasecontrollerReporttype() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyPurchaseController/billExpenses")
    public ResponseEntity<List<PharmacyPurchaseControllerBillExpensesView>> apiPharmacypurchasecontrollerBillexpenses() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getBillExpenses();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyPurchaseControllerBillExpensesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyPurchaseControllerBillExpensesView(String descreption, PharmacyPurchaseControllerBillExpensesItemView item, double netValue) {}

    private static PharmacyPurchaseControllerBillExpensesView toPharmacyPurchaseControllerBillExpensesView(BillItem source) {
        return source == null ? null : new PharmacyPurchaseControllerBillExpensesView(source.getDescreption(), source.getItem() == null ? null : toPharmacyPurchaseControllerBillExpensesItemView(source.getItem()), source.getNetValue());
    }

    public record PharmacyPurchaseControllerBillExpensesItemView(String name) {}

    private static PharmacyPurchaseControllerBillExpensesItemView toPharmacyPurchaseControllerBillExpensesItemView(Item source) {
        return source == null ? null : new PharmacyPurchaseControllerBillExpensesItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyPurchaseController/navigateToItemWiseProcurementReport")
    public ResponseEntity<Void> apiPharmacypurchasecontrollerNavigatetoitemwiseprocurementreport() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        bean.navigateToItemWiseProcurementReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyPurchaseController/navigateToAddNewPharmacyWholesaleDirectPurchaseBill")
    public ResponseEntity<Void> apiPharmacypurchasecontrollerNavigatetoaddnewpharmacywholesaledirectpurchasebill() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        bean.navigateToAddNewPharmacyWholesaleDirectPurchaseBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyPurchaseController/toDate")
    public ResponseEntity<Date> apiPharmacypurchasecontrollerTodate() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyPurchaseController/makeNull")
    public ResponseEntity<Void> apiPharmacypurchasecontrollerMakenull() {
        PharmacyPurchaseController bean = pharmacyPurchaseControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
