package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreIssueController;
import com.divudi.core.entity.BillItem;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreIssueControllerEndpoints {

    private final ObjectProvider<StoreIssueController> storeIssueControllerProvider;

    public RhStoreIssueControllerEndpoints(ObjectProvider<StoreIssueController> storeIssueControllerProvider) {
        this.storeIssueControllerProvider = storeIssueControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeIssueController/qty")
    public ResponseEntity<Double> apiStoreissuecontrollerQty() {
        StoreIssueController bean = storeIssueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeIssueController/errorMessage")
    public ResponseEntity<String> apiStoreissuecontrollerErrormessage() {
        StoreIssueController bean = storeIssueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeIssueController/billItem")
    public ResponseEntity<StoreIssueControllerBillItemView> apiStoreissuecontrollerBillitem() {
        StoreIssueController bean = storeIssueControllerProvider.getObject();
        return ResponseEntity.ok(toStoreIssueControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreIssueControllerBillItemView(double netRate, double netValue) {}

    private static StoreIssueControllerBillItemView toStoreIssueControllerBillItemView(BillItem source) {
        return source == null ? null : new StoreIssueControllerBillItemView(source.getNetRate(), source.getNetValue());
    }
}
