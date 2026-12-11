package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.RetailSaleNativeSqlController1;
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
public class RhRetailSaleNativeSqlController1Endpoints {

    private final ObjectProvider<RetailSaleNativeSqlController1> retailSaleNativeSqlController1Provider;

    public RhRetailSaleNativeSqlController1Endpoints(ObjectProvider<RetailSaleNativeSqlController1> retailSaleNativeSqlController1Provider) {
        this.retailSaleNativeSqlController1Provider = retailSaleNativeSqlController1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/patientDetailsEditable")
    public ResponseEntity<Boolean> apiRetailsalenativesqlcontroller1Patientdetailseditable() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/billItem")
    public ResponseEntity<RetailSaleNativeSqlController1BillItemView> apiRetailsalenativesqlcontroller1Billitem() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController1BillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController1BillItemView(double netRate) {}

    private static RetailSaleNativeSqlController1BillItemView toRetailSaleNativeSqlController1BillItemView(BillItem source) {
        return source == null ? null : new RetailSaleNativeSqlController1BillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/paymentMethod")
    public ResponseEntity<PaymentMethod> apiRetailsalenativesqlcontroller1Paymentmethod() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/billItemDataList")
    public ResponseEntity<List<RetailSaleNativeSqlController1BillItemDataListView>> apiRetailsalenativesqlcontroller1Billitemdatalist() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRetailSaleNativeSqlController1BillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController1BillItemDataListView(String doe, String itemName, double netValue, double qty, double rate) {}

    private static RetailSaleNativeSqlController1BillItemDataListView toRetailSaleNativeSqlController1BillItemDataListView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController1BillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController1/balance")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller1Balance() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/comment")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller1Comment() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/intQty")
    public ResponseEntity<Integer> apiRetailsalenativesqlcontroller1Intqty() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/retailSaleNativeSqlController1/calculateBillItemListner")
    public ResponseEntity<Void> apiRetailsalenativesqlcontroller1Calculatebillitemlistner(@RequestBody RetailSaleNativeSqlController1CalculateBillItemListnerRequest body) {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RetailSaleNativeSqlController1CalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/stockShortageMessage")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller1Stockshortagemessage() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getStockShortageMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController1/cashPaid")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller1Cashpaid() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController1/itemDataForSubstitution")
    public ResponseEntity<RetailSaleNativeSqlController1ItemDataForSubstitutionView> apiRetailsalenativesqlcontroller1Itemdataforsubstitution() {
        RetailSaleNativeSqlController1 bean = retailSaleNativeSqlController1Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController1ItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController1ItemDataForSubstitutionView(String itemName) {}

    private static RetailSaleNativeSqlController1ItemDataForSubstitutionView toRetailSaleNativeSqlController1ItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController1ItemDataForSubstitutionView(source.getItemName());
    }
}
