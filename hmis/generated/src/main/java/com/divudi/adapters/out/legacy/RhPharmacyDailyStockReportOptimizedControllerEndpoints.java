package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDailyStockReportOptimizedController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyDailyStockReportOptimizedControllerEndpoints {

    private final ObjectProvider<PharmacyDailyStockReportOptimizedController> pharmacyDailyStockReportOptimizedControllerProvider;

    public RhPharmacyDailyStockReportOptimizedControllerEndpoints(ObjectProvider<PharmacyDailyStockReportOptimizedController> pharmacyDailyStockReportOptimizedControllerProvider) {
        this.pharmacyDailyStockReportOptimizedControllerProvider = pharmacyDailyStockReportOptimizedControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockReportOptimizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyDailyStockReportOptimizedController/navigateToDailyStockReport")
    public ResponseEntity<Void> apiPharmacydailystockreportoptimizedcontrollerNavigatetodailystockreport() {
        PharmacyDailyStockReportOptimizedController bean = pharmacyDailyStockReportOptimizedControllerProvider.getObject();
        bean.navigateToDailyStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockReportOptimizedController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockReportOptimizedController/fromDate")
    public ResponseEntity<Date> apiPharmacydailystockreportoptimizedcontrollerFromdate() {
        PharmacyDailyStockReportOptimizedController bean = pharmacyDailyStockReportOptimizedControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
