package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.RetailSaleNativeSqlController;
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
public class RhRetailSaleNativeSqlControllerEndpoints {

    private final ObjectProvider<RetailSaleNativeSqlController> retailSaleNativeSqlControllerProvider;

    public RhRetailSaleNativeSqlControllerEndpoints(ObjectProvider<RetailSaleNativeSqlController> retailSaleNativeSqlControllerProvider) {
        this.retailSaleNativeSqlControllerProvider = retailSaleNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/stockShortageMessage")
    public ResponseEntity<String> apiRetailsalenativesqlcontrollerStockshortagemessage() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStockShortageMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiRetailsalenativesqlcontrollerPatientdetailseditable() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/retailSaleNativeSqlController/pharmacyRetailSaleNative")
    public ResponseEntity<Void> apiRetailsalenativesqlcontrollerPharmacyretailsalenative() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        bean.pharmacyRetailSaleNative();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiRetailsalenativesqlcontrollerPaymentmethod() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController/cashPaid")
    public ResponseEntity<Double> apiRetailsalenativesqlcontrollerCashpaid() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController/balance")
    public ResponseEntity<Double> apiRetailsalenativesqlcontrollerBalance() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/comment")
    public ResponseEntity<String> apiRetailsalenativesqlcontrollerComment() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/billItemDataList")
    public ResponseEntity<List<RetailSaleNativeSqlControllerBillItemDataListView>> apiRetailsalenativesqlcontrollerBillitemdatalist() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRetailSaleNativeSqlControllerBillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlControllerBillItemDataListView(String doe, String itemName, double netValue, double qty, double rate) {}

    private static RetailSaleNativeSqlControllerBillItemDataListView toRetailSaleNativeSqlControllerBillItemDataListView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlControllerBillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/retailSaleNativeSqlController/calculateBillItemListner")
    public ResponseEntity<Void> apiRetailsalenativesqlcontrollerCalculatebillitemlistner(@RequestBody RetailSaleNativeSqlControllerCalculateBillItemListnerRequest body) {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RetailSaleNativeSqlControllerCalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/intQty")
    public ResponseEntity<Integer> apiRetailsalenativesqlcontrollerIntqty() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/billItem")
    public ResponseEntity<RetailSaleNativeSqlControllerBillItemView> apiRetailsalenativesqlcontrollerBillitem() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlControllerBillItemView(double netRate) {}

    private static RetailSaleNativeSqlControllerBillItemView toRetailSaleNativeSqlControllerBillItemView(BillItem source) {
        return source == null ? null : new RetailSaleNativeSqlControllerBillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController/itemDataForSubstitution")
    public ResponseEntity<RetailSaleNativeSqlControllerItemDataForSubstitutionView> apiRetailsalenativesqlcontrollerItemdataforsubstitution() {
        RetailSaleNativeSqlController bean = retailSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlControllerItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlControllerItemDataForSubstitutionView(String itemName) {}

    private static RetailSaleNativeSqlControllerItemDataForSubstitutionView toRetailSaleNativeSqlControllerItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlControllerItemDataForSubstitutionView(source.getItemName());
    }
}
