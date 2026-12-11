package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.RetailSaleForCashierNativeSqlController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.dto.BillItemData;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.BillItem;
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
public class RhRetailSaleForCashierNativeSqlControllerEndpoints {

    private final ObjectProvider<RetailSaleForCashierNativeSqlController> retailSaleForCashierNativeSqlControllerProvider;

    public RhRetailSaleForCashierNativeSqlControllerEndpoints(ObjectProvider<RetailSaleForCashierNativeSqlController> retailSaleForCashierNativeSqlControllerProvider) {
        this.retailSaleForCashierNativeSqlControllerProvider = retailSaleForCashierNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/intQty")
    public ResponseEntity<Integer> apiRetailsaleforcashiernativesqlcontrollerIntqty() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/balance")
    public ResponseEntity<Double> apiRetailsaleforcashiernativesqlcontrollerBalance() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/billItemDataList")
    public ResponseEntity<List<RetailSaleForCashierNativeSqlControllerBillItemDataListView>> apiRetailsaleforcashiernativesqlcontrollerBillitemdatalist() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRetailSaleForCashierNativeSqlControllerBillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleForCashierNativeSqlControllerBillItemDataListView(String doe, String itemName, double netValue, double qty, double rate, Long stockId) {}

    private static RetailSaleForCashierNativeSqlControllerBillItemDataListView toRetailSaleForCashierNativeSqlControllerBillItemDataListView(BillItemData source) {
        return source == null ? null : new RetailSaleForCashierNativeSqlControllerBillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate(), source.getStockId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/itemDataForSubstitution")
    public ResponseEntity<RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView> apiRetailsaleforcashiernativesqlcontrollerItemdataforsubstitution() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toRetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView(String itemName) {}

    private static RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView toRetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView(source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/billItem")
    public ResponseEntity<RetailSaleForCashierNativeSqlControllerBillItemView> apiRetailsaleforcashiernativesqlcontrollerBillitem() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toRetailSaleForCashierNativeSqlControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleForCashierNativeSqlControllerBillItemView(double netRate) {}

    private static RetailSaleForCashierNativeSqlControllerBillItemView toRetailSaleForCashierNativeSqlControllerBillItemView(BillItem source) {
        return source == null ? null : new RetailSaleForCashierNativeSqlControllerBillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/retailSaleForCashierNativeSqlController/navigateToPharmacyBillForCashierNativeFromMenu")
    public ResponseEntity<Void> apiRetailsaleforcashiernativesqlcontrollerNavigatetopharmacybillforcashiernativefrommenu() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        bean.navigateToPharmacyBillForCashierNativeFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiRetailsaleforcashiernativesqlcontrollerPatientdetailseditable() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/comment")
    public ResponseEntity<String> apiRetailsaleforcashiernativesqlcontrollerComment() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/cashPaid")
    public ResponseEntity<Double> apiRetailsaleforcashiernativesqlcontrollerCashpaid() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleForCashierNativeSqlController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiRetailsaleforcashiernativesqlcontrollerPaymentmethod() {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleForCashierNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/retailSaleForCashierNativeSqlController/calculateBillItemListner")
    public ResponseEntity<Void> apiRetailsaleforcashiernativesqlcontrollerCalculatebillitemlistner(@RequestBody RetailSaleForCashierNativeSqlControllerCalculateBillItemListnerRequest body) {
        RetailSaleForCashierNativeSqlController bean = retailSaleForCashierNativeSqlControllerProvider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RetailSaleForCashierNativeSqlControllerCalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}
}
