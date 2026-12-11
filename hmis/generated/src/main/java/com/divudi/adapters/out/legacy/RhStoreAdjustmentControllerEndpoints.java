package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreAdjustmentController;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.Stock;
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
public class RhStoreAdjustmentControllerEndpoints {

    private final ObjectProvider<StoreAdjustmentController> storeAdjustmentControllerProvider;

    public RhStoreAdjustmentControllerEndpoints(ObjectProvider<StoreAdjustmentController> storeAdjustmentControllerProvider) {
        this.storeAdjustmentControllerProvider = storeAdjustmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAdjustmentController/rsr")
    public ResponseEntity<Double> apiStoreadjustmentcontrollerRsr() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRsr());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAdjustmentController/selectedItemStock")
    public ResponseEntity<List<StoreAdjustmentControllerSelectedItemStockView>> apiStoreadjustmentcontrollerSelecteditemstock() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        List<Stock> legacyItems = bean.getSelectedItemStock();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAdjustmentControllerSelectedItemStockView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAdjustmentControllerSelectedItemStockView(Long id, StoreAdjustmentControllerSelectedItemStockItemBatchView itemBatch, Double stock) {}

    private static StoreAdjustmentControllerSelectedItemStockView toStoreAdjustmentControllerSelectedItemStockView(Stock source) {
        return source == null ? null : new StoreAdjustmentControllerSelectedItemStockView(source.getId(), source.getItemBatch() == null ? null : toStoreAdjustmentControllerSelectedItemStockItemBatchView(source.getItemBatch()), source.getStock());
    }

    public record StoreAdjustmentControllerSelectedItemStockItemBatchView(String dateOfExpire, double purcahseRate, double retailsaleRate) {}

    private static StoreAdjustmentControllerSelectedItemStockItemBatchView toStoreAdjustmentControllerSelectedItemStockItemBatchView(ItemBatch source) {
        return source == null ? null : new StoreAdjustmentControllerSelectedItemStockItemBatchView(source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()), source.getPurcahseRate(), source.getRetailsaleRate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAdjustmentController/pr")
    public ResponseEntity<Double> apiStoreadjustmentcontrollerPr() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPr());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAdjustmentController/qty")
    public ResponseEntity<Double> apiStoreadjustmentcontrollerQty() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAdjustmentController/makeNull")
    public ResponseEntity<Void> apiStoreadjustmentcontrollerMakenull() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAdjustmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAdjustmentController/comment")
    public ResponseEntity<String> apiStoreadjustmentcontrollerComment() {
        StoreAdjustmentController bean = storeAdjustmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
