package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDirectPurchaseController;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.math.BigDecimal;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyDirectPurchaseControllerEndpoints {

    private final ObjectProvider<PharmacyDirectPurchaseController> pharmacyDirectPurchaseControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacyDirectPurchaseControllerEndpoints(ObjectProvider<PharmacyDirectPurchaseController> pharmacyDirectPurchaseControllerProvider, ApplicationGates gates) {
        this.pharmacyDirectPurchaseControllerProvider = pharmacyDirectPurchaseControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDirectPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDirectPurchaseController/editBatch")
    public ResponseEntity<String> apiPharmacydirectpurchasecontrollerEditbatch() {
        PharmacyDirectPurchaseController bean = pharmacyDirectPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEditBatch());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDirectPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyDirectPurchaseController/navigateToStartNewDirectPurchaseBill")
    public ResponseEntity<Void> apiPharmacydirectpurchasecontrollerNavigatetostartnewdirectpurchasebill() {
        PharmacyDirectPurchaseController bean = pharmacyDirectPurchaseControllerProvider.getObject();
        bean.navigateToStartNewDirectPurchaseBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDirectPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDirectPurchaseController/editingBillItem")
    public ResponseEntity<PharmacyDirectPurchaseControllerEditingBillItemView> apiPharmacydirectpurchasecontrollerEditingbillitem() {
        PharmacyDirectPurchaseController bean = pharmacyDirectPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyDirectPurchaseControllerEditingBillItemView(bean.getEditingBillItem(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyDirectPurchaseControllerEditingBillItemView(PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView billItemFinanceDetails, @JsonInclude(JsonInclude.Include.NON_NULL) PharmacyDirectPurchaseControllerEditingBillItemItemView item) {}

    private static PharmacyDirectPurchaseControllerEditingBillItemView toPharmacyDirectPurchaseControllerEditingBillItemView(BillItem source, ApplicationGates gates) {
        return source == null ? null : new PharmacyDirectPurchaseControllerEditingBillItemView(source.getBillItemFinanceDetails() == null ? null : toPharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView(source.getBillItemFinanceDetails()), gates.g330() ? (source.getItem() == null ? null : toPharmacyDirectPurchaseControllerEditingBillItemItemView(source.getItem())) : null);
    }

    public record PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView(BigDecimal freeQuantity, BigDecimal lineDiscountRate, BigDecimal lineGrossRate, BigDecimal quantity, BigDecimal retailSaleRate, BigDecimal wholesaleRate) {}

    private static PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView toPharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView(BillItemFinanceDetails source) {
        return source == null ? null : new PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView(source.getFreeQuantity(), source.getLineDiscountRate(), source.getLineGrossRate(), source.getQuantity(), source.getRetailSaleRate(), source.getWholesaleRate());
    }

    public record PharmacyDirectPurchaseControllerEditingBillItemItemView(String name) {}

    private static PharmacyDirectPurchaseControllerEditingBillItemItemView toPharmacyDirectPurchaseControllerEditingBillItemItemView(Item source) {
        return source == null ? null : new PharmacyDirectPurchaseControllerEditingBillItemItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDirectPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDirectPurchaseController/warningMessage")
    public ResponseEntity<String> apiPharmacydirectpurchasecontrollerWarningmessage() {
        PharmacyDirectPurchaseController bean = pharmacyDirectPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWarningMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDirectPurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDirectPurchaseController/editDoe")
    public ResponseEntity<Date> apiPharmacydirectpurchasecontrollerEditdoe() {
        PharmacyDirectPurchaseController bean = pharmacyDirectPurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEditDoe());
    }
}
