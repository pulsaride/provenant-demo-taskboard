package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderRequestController;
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
public class RhPurchaseOrderRequestControllerEndpoints {

    private final ObjectProvider<PurchaseOrderRequestController> purchaseOrderRequestControllerProvider;

    public RhPurchaseOrderRequestControllerEndpoints(ObjectProvider<PurchaseOrderRequestController> purchaseOrderRequestControllerProvider) {
        this.purchaseOrderRequestControllerProvider = purchaseOrderRequestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/purchaseOrderRequestController/dealorItems")
    public ResponseEntity<List<Map<String, String>>> apiPurchaseorderrequestcontrollerDealoritems() {
        PurchaseOrderRequestController bean = purchaseOrderRequestControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderRequestController/sendPurchaseOrderEmail")
    public ResponseEntity<Void> apiPurchaseorderrequestcontrollerSendpurchaseorderemail(@RequestBody String body) {
        PurchaseOrderRequestController bean = purchaseOrderRequestControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendPurchaseOrderEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderRequestController/emailRecipient")
    public ResponseEntity<String> apiPurchaseorderrequestcontrollerEmailrecipient() {
        PurchaseOrderRequestController bean = purchaseOrderRequestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/purchaseOrderRequestController/navigateToCreateNewPurchaseOrder")
    public ResponseEntity<Void> apiPurchaseorderrequestcontrollerNavigatetocreatenewpurchaseorder() {
        PurchaseOrderRequestController bean = purchaseOrderRequestControllerProvider.getObject();
        bean.navigateToCreateNewPurchaseOrder();
        return ResponseEntity.noContent().build();
    }
}
