package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.RetailSaleNativeSqlController2;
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
public class RhRetailSaleNativeSqlController2Endpoints {

    private final ObjectProvider<RetailSaleNativeSqlController2> retailSaleNativeSqlController2Provider;

    public RhRetailSaleNativeSqlController2Endpoints(ObjectProvider<RetailSaleNativeSqlController2> retailSaleNativeSqlController2Provider) {
        this.retailSaleNativeSqlController2Provider = retailSaleNativeSqlController2Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/billItem")
    public ResponseEntity<RetailSaleNativeSqlController2BillItemView> apiRetailsalenativesqlcontroller2Billitem() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController2BillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController2BillItemView(double netRate) {}

    private static RetailSaleNativeSqlController2BillItemView toRetailSaleNativeSqlController2BillItemView(BillItem source) {
        return source == null ? null : new RetailSaleNativeSqlController2BillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/retailSaleNativeSqlController2/calculateBillItemListner")
    public ResponseEntity<Void> apiRetailsalenativesqlcontroller2Calculatebillitemlistner(@RequestBody RetailSaleNativeSqlController2CalculateBillItemListnerRequest body) {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RetailSaleNativeSqlController2CalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/comment")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller2Comment() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController2/cashPaid")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller2Cashpaid() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/billItemDataList")
    public ResponseEntity<List<RetailSaleNativeSqlController2BillItemDataListView>> apiRetailsalenativesqlcontroller2Billitemdatalist() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRetailSaleNativeSqlController2BillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController2BillItemDataListView(String doe, String itemName, double netValue, double qty, double rate) {}

    private static RetailSaleNativeSqlController2BillItemDataListView toRetailSaleNativeSqlController2BillItemDataListView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController2BillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/patientDetailsEditable")
    public ResponseEntity<Boolean> apiRetailsalenativesqlcontroller2Patientdetailseditable() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController2/balance")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller2Balance() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/intQty")
    public ResponseEntity<Integer> apiRetailsalenativesqlcontroller2Intqty() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/itemDataForSubstitution")
    public ResponseEntity<RetailSaleNativeSqlController2ItemDataForSubstitutionView> apiRetailsalenativesqlcontroller2Itemdataforsubstitution() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController2ItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController2ItemDataForSubstitutionView(String itemName) {}

    private static RetailSaleNativeSqlController2ItemDataForSubstitutionView toRetailSaleNativeSqlController2ItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController2ItemDataForSubstitutionView(source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/paymentMethod")
    public ResponseEntity<PaymentMethod> apiRetailsalenativesqlcontroller2Paymentmethod() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController2/stockShortageMessage")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller2Stockshortagemessage() {
        RetailSaleNativeSqlController2 bean = retailSaleNativeSqlController2Provider.getObject();
        return ResponseEntity.ok(bean.getStockShortageMessage());
    }
}
