package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.RetailSaleNativeSqlController3;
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
public class RhRetailSaleNativeSqlController3Endpoints {

    private final ObjectProvider<RetailSaleNativeSqlController3> retailSaleNativeSqlController3Provider;

    public RhRetailSaleNativeSqlController3Endpoints(ObjectProvider<RetailSaleNativeSqlController3> retailSaleNativeSqlController3Provider) {
        this.retailSaleNativeSqlController3Provider = retailSaleNativeSqlController3Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/billItemDataList")
    public ResponseEntity<List<RetailSaleNativeSqlController3BillItemDataListView>> apiRetailsalenativesqlcontroller3Billitemdatalist() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        List<BillItemData> legacyItems = bean.getBillItemDataList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRetailSaleNativeSqlController3BillItemDataListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController3BillItemDataListView(String doe, String itemName, double netValue, double qty, double rate) {}

    private static RetailSaleNativeSqlController3BillItemDataListView toRetailSaleNativeSqlController3BillItemDataListView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController3BillItemDataListView(source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getItemName(), source.getNetValue(), source.getQty(), source.getRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/paymentMethod")
    public ResponseEntity<PaymentMethod> apiRetailsalenativesqlcontroller3Paymentmethod() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/billItem")
    public ResponseEntity<RetailSaleNativeSqlController3BillItemView> apiRetailsalenativesqlcontroller3Billitem() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController3BillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController3BillItemView(double netRate) {}

    private static RetailSaleNativeSqlController3BillItemView toRetailSaleNativeSqlController3BillItemView(BillItem source) {
        return source == null ? null : new RetailSaleNativeSqlController3BillItemView(source.getNetRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/itemDataForSubstitution")
    public ResponseEntity<RetailSaleNativeSqlController3ItemDataForSubstitutionView> apiRetailsalenativesqlcontroller3Itemdataforsubstitution() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(toRetailSaleNativeSqlController3ItemDataForSubstitutionView(bean.getItemDataForSubstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RetailSaleNativeSqlController3ItemDataForSubstitutionView(String itemName) {}

    private static RetailSaleNativeSqlController3ItemDataForSubstitutionView toRetailSaleNativeSqlController3ItemDataForSubstitutionView(BillItemData source) {
        return source == null ? null : new RetailSaleNativeSqlController3ItemDataForSubstitutionView(source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController3/balance")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller3Balance() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/intQty")
    public ResponseEntity<Integer> apiRetailsalenativesqlcontroller3Intqty() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getIntQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/stockShortageMessage")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller3Stockshortagemessage() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getStockShortageMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/retailSaleNativeSqlController3/cashPaid")
    public ResponseEntity<Double> apiRetailsalenativesqlcontroller3Cashpaid() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/retailSaleNativeSqlController3/calculateBillItemListner")
    public ResponseEntity<Void> apiRetailsalenativesqlcontroller3Calculatebillitemlistner(@RequestBody RetailSaleNativeSqlController3CalculateBillItemListnerRequest body) {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        bean.setIntQty(body.intQty());
        bean.setStockDto(body.stockDto());
        bean.calculateBillItemListner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RetailSaleNativeSqlController3CalculateBillItemListnerRequest(Integer intQty, StockDTO stockDto) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/patientDetailsEditable")
    public ResponseEntity<Boolean> apiRetailsalenativesqlcontroller3Patientdetailseditable() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.RetailSaleNativeSqlController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/retailSaleNativeSqlController3/comment")
    public ResponseEntity<String> apiRetailsalenativesqlcontroller3Comment() {
        RetailSaleNativeSqlController3 bean = retailSaleNativeSqlController3Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
