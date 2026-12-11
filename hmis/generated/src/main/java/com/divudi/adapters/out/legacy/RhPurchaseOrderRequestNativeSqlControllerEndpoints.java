package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderRequestNativeSqlController;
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
public class RhPurchaseOrderRequestNativeSqlControllerEndpoints {

    private final ObjectProvider<PurchaseOrderRequestNativeSqlController> purchaseOrderRequestNativeSqlControllerProvider;

    public RhPurchaseOrderRequestNativeSqlControllerEndpoints(ObjectProvider<PurchaseOrderRequestNativeSqlController> purchaseOrderRequestNativeSqlControllerProvider) {
        this.purchaseOrderRequestNativeSqlControllerProvider = purchaseOrderRequestNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderRequestNativeSqlController/navigateToCreateNewPurchaseOrder")
    public ResponseEntity<Void> apiPurchaseorderrequestnativesqlcontrollerNavigatetocreatenewpurchaseorder() {
        PurchaseOrderRequestNativeSqlController bean = purchaseOrderRequestNativeSqlControllerProvider.getObject();
        bean.navigateToCreateNewPurchaseOrder();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/purchaseOrderRequestNativeSqlController/dealorItems")
    public ResponseEntity<List<Map<String, String>>> apiPurchaseorderrequestnativesqlcontrollerDealoritems() {
        PurchaseOrderRequestNativeSqlController bean = purchaseOrderRequestNativeSqlControllerProvider.getObject();
        var optionSource = bean.getDealorItems();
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

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderRequestNativeSqlController/emailRecipient")
    public ResponseEntity<String> apiPurchaseorderrequestnativesqlcontrollerEmailrecipient() {
        PurchaseOrderRequestNativeSqlController bean = purchaseOrderRequestNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/purchaseOrderRequestNativeSqlController/navigateToUpdatePurchaseOrder")
    public ResponseEntity<Void> apiPurchaseorderrequestnativesqlcontrollerNavigatetoupdatepurchaseorder(@RequestParam(name = "billId", required = true) Long billId) {
        PurchaseOrderRequestNativeSqlController bean = purchaseOrderRequestNativeSqlControllerProvider.getObject();
        bean.navigateToUpdatePurchaseOrder(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderRequestNativeSqlController/sendPurchaseOrderEmail")
    public ResponseEntity<Void> apiPurchaseorderrequestnativesqlcontrollerSendpurchaseorderemail(@RequestBody String body) {
        PurchaseOrderRequestNativeSqlController bean = purchaseOrderRequestNativeSqlControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendPurchaseOrderEmail();
        return ResponseEntity.noContent().build();
    }
}
