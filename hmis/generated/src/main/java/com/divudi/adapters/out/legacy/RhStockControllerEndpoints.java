package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.StockController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.Stock;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStockControllerEndpoints {

    private final ObjectProvider<StockController> stockControllerProvider;

    public RhStockControllerEndpoints(ObjectProvider<StockController> stockControllerProvider) {
        this.stockControllerProvider = stockControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/selectedItemStocks")
    public ResponseEntity<List<StockControllerSelectedItemStocksView>> apiStockcontrollerSelecteditemstocks() {
        StockController bean = stockControllerProvider.getObject();
        List<Stock> legacyItems = bean.getSelectedItemStocks();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStockControllerSelectedItemStocksView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockControllerSelectedItemStocksView(StockControllerSelectedItemStocksDepartmentView department, StockControllerSelectedItemStocksItemBatchView itemBatch, Double stock) {}

    private static StockControllerSelectedItemStocksView toStockControllerSelectedItemStocksView(Stock source) {
        return source == null ? null : new StockControllerSelectedItemStocksView(source.getDepartment() == null ? null : toStockControllerSelectedItemStocksDepartmentView(source.getDepartment()), source.getItemBatch() == null ? null : toStockControllerSelectedItemStocksItemBatchView(source.getItemBatch()), source.getStock());
    }

    public record StockControllerSelectedItemStocksDepartmentView(String name) {}

    private static StockControllerSelectedItemStocksDepartmentView toStockControllerSelectedItemStocksDepartmentView(Department source) {
        return source == null ? null : new StockControllerSelectedItemStocksDepartmentView(source.getName());
    }

    public record StockControllerSelectedItemStocksItemBatchView(String dateOfExpire) {}

    private static StockControllerSelectedItemStocksItemBatchView toStockControllerSelectedItemStocksItemBatchView(ItemBatch source) {
        return source == null ? null : new StockControllerSelectedItemStocksItemBatchView(source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()));
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/expiaringStockQty")
    public ResponseEntity<Double> apiStockcontrollerExpiaringstockqty() {
        StockController bean = stockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExpiaringStockQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/totalStockQty")
    public ResponseEntity<Double> apiStockcontrollerTotalstockqty() {
        StockController bean = stockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStockQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/shortExpiaryDate")
    public ResponseEntity<Date> apiStockcontrollerShortexpiarydate() {
        StockController bean = stockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getShortExpiaryDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/stockController/addItemNamesToAllStocks")
    public ResponseEntity<Void> apiStockcontrollerAdditemnamestoallstocks() {
        StockController bean = stockControllerProvider.getObject();
        bean.addItemNamesToAllStocks();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/selectedItem")
    public ResponseEntity<StockControllerSelectedItemView> apiStockcontrollerSelecteditem() {
        StockController bean = stockControllerProvider.getObject();
        return ResponseEntity.ok(toStockControllerSelectedItemView(bean.getSelectedItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockControllerSelectedItemView(String name) {}

    private static StockControllerSelectedItemView toStockControllerSelectedItemView(Item source) {
        return source == null ? null : new StockControllerSelectedItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockController/selectedItemExpiaringStocks")
    public ResponseEntity<List<StockControllerSelectedItemExpiaringStocksView>> apiStockcontrollerSelecteditemexpiaringstocks() {
        StockController bean = stockControllerProvider.getObject();
        List<Stock> legacyItems = bean.getSelectedItemExpiaringStocks();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStockControllerSelectedItemExpiaringStocksView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockControllerSelectedItemExpiaringStocksView(StockControllerSelectedItemExpiaringStocksDepartmentView department, StockControllerSelectedItemExpiaringStocksItemBatchView itemBatch, Double stock) {}

    private static StockControllerSelectedItemExpiaringStocksView toStockControllerSelectedItemExpiaringStocksView(Stock source) {
        return source == null ? null : new StockControllerSelectedItemExpiaringStocksView(source.getDepartment() == null ? null : toStockControllerSelectedItemExpiaringStocksDepartmentView(source.getDepartment()), source.getItemBatch() == null ? null : toStockControllerSelectedItemExpiaringStocksItemBatchView(source.getItemBatch()), source.getStock());
    }

    public record StockControllerSelectedItemExpiaringStocksDepartmentView(String name) {}

    private static StockControllerSelectedItemExpiaringStocksDepartmentView toStockControllerSelectedItemExpiaringStocksDepartmentView(Department source) {
        return source == null ? null : new StockControllerSelectedItemExpiaringStocksDepartmentView(source.getName());
    }

    public record StockControllerSelectedItemExpiaringStocksItemBatchView(String dateOfExpire) {}

    private static StockControllerSelectedItemExpiaringStocksItemBatchView toStockControllerSelectedItemExpiaringStocksItemBatchView(ItemBatch source) {
        return source == null ? null : new StockControllerSelectedItemExpiaringStocksItemBatchView(source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire()));
    }
}
