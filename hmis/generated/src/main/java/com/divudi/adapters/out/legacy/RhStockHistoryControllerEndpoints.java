package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.StockHistoryController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.StockHistoryArchive;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhStockHistoryControllerEndpoints {

    private final ObjectProvider<StockHistoryController> stockHistoryControllerProvider;
    private final ApplicationGates gates;

    public RhStockHistoryControllerEndpoints(ObjectProvider<StockHistoryController> stockHistoryControllerProvider, ApplicationGates gates) {
        this.stockHistoryControllerProvider = stockHistoryControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/stockHistoryController/navigateToViewStockHistoryById")
    public ResponseEntity<Void> apiStockhistorycontrollerNavigatetoviewstockhistorybyid(@RequestParam(name = "id", required = true) Long id) {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        bean.navigateToViewStockHistoryById(id);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/totalStockSaleValue")
    public ResponseEntity<Double> apiStockhistorycontrollerTotalstocksalevalue() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStockSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/stockHistoryController/viewPharmacyStockHistory")
    public ResponseEntity<Void> apiStockhistorycontrollerViewpharmacystockhistory() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        bean.viewPharmacyStockHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/historyDate")
    public ResponseEntity<Date> apiStockhistorycontrollerHistorydate() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHistoryDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/includeArchived")
    public ResponseEntity<Boolean> apiStockhistorycontrollerIncludearchived() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeArchived());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/departmentType")
    public ResponseEntity<DepartmentType> apiStockhistorycontrollerDepartmenttype() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/pharmacyStockHistoriesArchive")
    public ResponseEntity<List<StockHistoryControllerPharmacyStockHistoriesArchiveView>> apiStockhistorycontrollerPharmacystockhistoriesarchive() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        List<StockHistoryArchive> legacyItems = bean.getPharmacyStockHistoriesArchive();
        boolean g271 = gates.g271();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStockHistoryControllerPharmacyStockHistoriesArchiveView(legacyItem, g271)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StockHistoryControllerPharmacyStockHistoriesArchiveView(String archivedAt, @JsonInclude(JsonInclude.Include.NON_NULL) StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView department, Long id, StockHistoryControllerPharmacyStockHistoriesArchiveItemView item, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockPurchaseValue, double stockQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockSaleValue) {}

    private static StockHistoryControllerPharmacyStockHistoriesArchiveView toStockHistoryControllerPharmacyStockHistoriesArchiveView(StockHistoryArchive source, boolean g271) {
        return source == null ? null : new StockHistoryControllerPharmacyStockHistoriesArchiveView(source.getArchivedAt() == null ? "" : String.valueOf(source.getArchivedAt()), g271 ? (source.getDepartment() == null ? null : toStockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView(source.getDepartment())) : null, source.getId(), source.getItem() == null ? null : toStockHistoryControllerPharmacyStockHistoriesArchiveItemView(source.getItem()), null, source.getStockQty(), null);
    }

    public record StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView(String name) {}

    private static StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView toStockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView(Department source) {
        return source == null ? null : new StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView(source.getName());
    }

    public record StockHistoryControllerPharmacyStockHistoriesArchiveItemView(String name) {}

    private static StockHistoryControllerPharmacyStockHistoriesArchiveItemView toStockHistoryControllerPharmacyStockHistoriesArchiveItemView(Item source) {
        return source == null ? null : new StockHistoryControllerPharmacyStockHistoriesArchiveItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/toDate")
    public ResponseEntity<Date> apiStockhistorycontrollerTodate() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/totalStockPurchaseValue")
    public ResponseEntity<Double> apiStockhistorycontrollerTotalstockpurchasevalue() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.StockHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/stockHistoryController/fromDate")
    public ResponseEntity<Date> apiStockhistorycontrollerFromdate() {
        StockHistoryController bean = stockHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
