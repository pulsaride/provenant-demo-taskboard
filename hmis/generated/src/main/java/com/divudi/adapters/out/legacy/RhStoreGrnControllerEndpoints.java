package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreGrnController;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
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
public class RhStoreGrnControllerEndpoints {

    private final ObjectProvider<StoreGrnController> storeGrnControllerProvider;

    public RhStoreGrnControllerEndpoints(ObjectProvider<StoreGrnController> storeGrnControllerProvider) {
        this.storeGrnControllerProvider = storeGrnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreGrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeGrnController/billExpenses")
    public ResponseEntity<List<StoreGrnControllerBillExpensesView>> apiStoregrncontrollerBillexpenses() {
        StoreGrnController bean = storeGrnControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getBillExpenses();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreGrnControllerBillExpensesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreGrnControllerBillExpensesView(String descreption, StoreGrnControllerBillExpensesItemView item, double netValue) {}

    private static StoreGrnControllerBillExpensesView toStoreGrnControllerBillExpensesView(BillItem source) {
        return source == null ? null : new StoreGrnControllerBillExpensesView(source.getDescreption(), source.getItem() == null ? null : toStoreGrnControllerBillExpensesItemView(source.getItem()), source.getNetValue());
    }

    public record StoreGrnControllerBillExpensesItemView(String name) {}

    private static StoreGrnControllerBillExpensesItemView toStoreGrnControllerBillExpensesItemView(Item source) {
        return source == null ? null : new StoreGrnControllerBillExpensesItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreGrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeGrnController/createSerialNumber")
    public ResponseEntity<Void> apiStoregrncontrollerCreateserialnumber() {
        StoreGrnController bean = storeGrnControllerProvider.getObject();
        bean.createSerialNumber();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreGrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeGrnController/navigateToRecieve")
    public ResponseEntity<Void> apiStoregrncontrollerNavigatetorecieve() {
        StoreGrnController bean = storeGrnControllerProvider.getObject();
        bean.navigateToRecieve();
        return ResponseEntity.noContent().build();
    }
}
