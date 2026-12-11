package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyRequestForBhtController;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Vmp;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyRequestForBhtControllerEndpoints {

    private final ObjectProvider<PharmacyRequestForBhtController> pharmacyRequestForBhtControllerProvider;

    public RhPharmacyRequestForBhtControllerEndpoints(ObjectProvider<PharmacyRequestForBhtController> pharmacyRequestForBhtControllerProvider) {
        this.pharmacyRequestForBhtControllerProvider = pharmacyRequestForBhtControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/includeAmp")
    public ResponseEntity<Boolean> apiPharmacyrequestforbhtcontrollerIncludeamp() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeAmp());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/substituteAmps")
    public ResponseEntity<List<Map<String, String>>> apiPharmacyrequestforbhtcontrollerSubstituteamps() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        var optionSource = bean.getSubstituteAmps();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyRequestForBhtController/errorMessage")
    public ResponseEntity<String> apiPharmacyrequestforbhtcontrollerErrormessage() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/includeVmp")
    public ResponseEntity<Boolean> apiPharmacyrequestforbhtcontrollerIncludevmp() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeVmp());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/editQty")
    public ResponseEntity<Double> apiPharmacyrequestforbhtcontrollerEditqty() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEditQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/includeAtm")
    public ResponseEntity<Boolean> apiPharmacyrequestforbhtcontrollerIncludeatm() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeAtm());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/comment")
    public ResponseEntity<String> apiPharmacyrequestforbhtcontrollerComment() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/qty")
    public ResponseEntity<Double> apiPharmacyrequestforbhtcontrollerQty() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/billItemForEdit")
    public ResponseEntity<PharmacyRequestForBhtControllerBillItemForEditView> apiPharmacyrequestforbhtcontrollerBillitemforedit() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyRequestForBhtControllerBillItemForEditView(bean.getBillItemForEdit()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyRequestForBhtControllerBillItemForEditView(PharmacyRequestForBhtControllerBillItemForEditItemView item) {}

    private static PharmacyRequestForBhtControllerBillItemForEditView toPharmacyRequestForBhtControllerBillItemForEditView(BillItem source) {
        return source == null ? null : new PharmacyRequestForBhtControllerBillItemForEditView(source.getItem() == null ? null : toPharmacyRequestForBhtControllerBillItemForEditItemView(source.getItem()));
    }

    public record PharmacyRequestForBhtControllerBillItemForEditItemView(String name) {}

    private static PharmacyRequestForBhtControllerBillItemForEditItemView toPharmacyRequestForBhtControllerBillItemForEditItemView(Item source) {
        return source == null ? null : new PharmacyRequestForBhtControllerBillItemForEditItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/itemsWithoutStocks")
    public ResponseEntity<List<PharmacyRequestForBhtControllerItemsWithoutStocksView>> apiPharmacyrequestforbhtcontrollerItemswithoutstocks() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        List<Item> legacyItems = bean.getItemsWithoutStocks();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyRequestForBhtControllerItemsWithoutStocksView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyRequestForBhtControllerItemsWithoutStocksView(Long id, String name, PharmacyRequestForBhtControllerItemsWithoutStocksVmpView vmp) {}

    private static PharmacyRequestForBhtControllerItemsWithoutStocksView toPharmacyRequestForBhtControllerItemsWithoutStocksView(Item source) {
        return source == null ? null : new PharmacyRequestForBhtControllerItemsWithoutStocksView(source.getId(), source.getName(), source.getVmp() == null ? null : toPharmacyRequestForBhtControllerItemsWithoutStocksVmpView(source.getVmp()));
    }

    public record PharmacyRequestForBhtControllerItemsWithoutStocksVmpView(String name) {}

    private static PharmacyRequestForBhtControllerItemsWithoutStocksVmpView toPharmacyRequestForBhtControllerItemsWithoutStocksVmpView(Vmp source) {
        return source == null ? null : new PharmacyRequestForBhtControllerItemsWithoutStocksVmpView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRequestForBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRequestForBhtController/includeVtm")
    public ResponseEntity<Boolean> apiPharmacyrequestforbhtcontrollerIncludevtm() {
        PharmacyRequestForBhtController bean = pharmacyRequestForBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeVtm());
    }
}
