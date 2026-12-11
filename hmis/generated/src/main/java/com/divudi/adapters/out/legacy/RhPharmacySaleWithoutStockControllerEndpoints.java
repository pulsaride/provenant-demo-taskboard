package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleWithoutStockController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.BillItem;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleWithoutStockControllerEndpoints {

    private final ObjectProvider<PharmacySaleWithoutStockController> pharmacySaleWithoutStockControllerProvider;

    public RhPharmacySaleWithoutStockControllerEndpoints(ObjectProvider<PharmacySaleWithoutStockController> pharmacySaleWithoutStockControllerProvider) {
        this.pharmacySaleWithoutStockControllerProvider = pharmacySaleWithoutStockControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/balance")
    public ResponseEntity<Double> apiPharmacysalewithoutstockcontrollerBalance() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/billItem")
    public ResponseEntity<PharmacySaleWithoutStockControllerBillItemView> apiPharmacysalewithoutstockcontrollerBillitem() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacySaleWithoutStockControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacySaleWithoutStockControllerBillItemView(double netRate, double netValue) {}

    private static PharmacySaleWithoutStockControllerBillItemView toPharmacySaleWithoutStockControllerBillItemView(BillItem source) {
        return source == null ? null : new PharmacySaleWithoutStockControllerBillItemView(source.getNetRate(), source.getNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/cashPaid")
    public ResponseEntity<Double> apiPharmacysalewithoutstockcontrollerCashpaid() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalewithoutstockcontrollerPaymentmethod() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/comment")
    public ResponseEntity<String> apiPharmacysalewithoutstockcontrollerComment() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleWithoutStockController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleWithoutStockController/errorMessage")
    public ResponseEntity<String> apiPharmacysalewithoutstockcontrollerErrormessage() {
        PharmacySaleWithoutStockController bean = pharmacySaleWithoutStockControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorMessage());
    }
}
