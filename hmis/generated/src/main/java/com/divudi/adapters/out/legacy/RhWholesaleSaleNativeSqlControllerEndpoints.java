package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.WholesaleSaleNativeSqlController;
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
public class RhWholesaleSaleNativeSqlControllerEndpoints {

    private final ObjectProvider<WholesaleSaleNativeSqlController> wholesaleSaleNativeSqlControllerProvider;

    public RhWholesaleSaleNativeSqlControllerEndpoints(ObjectProvider<WholesaleSaleNativeSqlController> wholesaleSaleNativeSqlControllerProvider) {
        this.wholesaleSaleNativeSqlControllerProvider = wholesaleSaleNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/itemDataForSubstitution")
    public ResponseEntity<WholesaleSaleNativeSqlControllerItemDataForSubstitutionView> apiWholesalesalenativesqlcontrollerItemdataforsubstitution() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toWholesaleSaleNativeSqlControllerItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WholesaleSaleNativeSqlControllerItemDataForSubstitutionView(String itemName) {}

    private static WholesaleSaleNativeSqlControllerItemDataForSubstitutionView toWholesaleSaleNativeSqlControllerItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new WholesaleSaleNativeSqlControllerItemDataForSubstitutionView(source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/comment")
    public ResponseEntity<String> apiWholesalesalenativesqlcontrollerComment() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiWholesalesalenativesqlcontrollerPatientdetailseditable() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/balance")
    public ResponseEntity<Double> apiWholesalesalenativesqlcontrollerBalance() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/wholesaleSaleNativeSqlController/resetAll")
    public ResponseEntity<Void> apiWholesalesalenativesqlcontrollerResetall() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/wholesaleSaleNativeSqlController/calculateBillItemListner")
    public ResponseEntity<Void> apiWholesalesalenativesqlcontrollerCalculatebillitemlistner(@RequestBody WholesaleSaleNativeSqlControllerCalculateBillItemListnerRequest body) {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WholesaleSaleNativeSqlControllerCalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/billItem")
    public ResponseEntity<WholesaleSaleNativeSqlControllerBillItemView> apiWholesalesalenativesqlcontrollerBillitem() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toWholesaleSaleNativeSqlControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WholesaleSaleNativeSqlControllerBillItemView(double netRate) {}

    private static WholesaleSaleNativeSqlControllerBillItemView toWholesaleSaleNativeSqlControllerBillItemView(BillItem source) {
        return source == null ? null : new WholesaleSaleNativeSqlControllerBillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/cashPaid")
    public ResponseEntity<Double> apiWholesalesalenativesqlcontrollerCashpaid() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiWholesalesalenativesqlcontrollerPaymentmethod() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/intQty")
    public ResponseEntity<Integer> apiWholesalesalenativesqlcontrollerIntqty() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WholesaleSaleNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wholesaleSaleNativeSqlController/billItemDataList")
    public ResponseEntity<List<WholesaleSaleNativeSqlControllerBillItemDataListView>> apiWholesalesalenativesqlcontrollerBillitemdatalist() {
        WholesaleSaleNativeSqlController bean = wholesaleSaleNativeSqlControllerProvider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toWholesaleSaleNativeSqlControllerBillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WholesaleSaleNativeSqlControllerBillItemDataListView(String doe, String itemName, double netValue, double qty, double rate) {}

    private static WholesaleSaleNativeSqlControllerBillItemDataListView toWholesaleSaleNativeSqlControllerBillItemDataListView(BillItemData source) {
        return source == null ? null : new WholesaleSaleNativeSqlControllerBillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate());
    }
}
