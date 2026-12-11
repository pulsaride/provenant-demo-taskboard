package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.optician.OpticianSaleController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.BillItem;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpticianSaleControllerEndpoints {

    private final ObjectProvider<OpticianSaleController> opticianSaleControllerProvider;

    public RhOpticianSaleControllerEndpoints(ObjectProvider<OpticianSaleController> opticianSaleControllerProvider) {
        this.opticianSaleControllerProvider = opticianSaleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpticiansalecontrollerPaymentmethod() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/billItem")
    public ResponseEntity<OpticianSaleControllerBillItemView> apiOpticiansalecontrollerBillitem() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(toOpticianSaleControllerBillItemView(bean.getBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpticianSaleControllerBillItemView(double netValue, double rate) {}

    private static OpticianSaleControllerBillItemView toOpticianSaleControllerBillItemView(BillItem source) {
        return source == null ? null : new OpticianSaleControllerBillItemView(source.getNetValue(), source.getRate());
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/cashPaid")
    public ResponseEntity<Double> apiOpticiansalecontrollerCashpaid() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/strComment")
    public ResponseEntity<String> apiOpticiansalecontrollerStrcomment() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStrComment());
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/comment")
    public ResponseEntity<String> apiOpticiansalecontrollerComment() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianSaleController/navigateToPharmacyRetailSale")
    public ResponseEntity<Void> apiOpticiansalecontrollerNavigatetopharmacyretailsale() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        bean.navigateToPharmacyRetailSale();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opticianSaleController/balance")
    public ResponseEntity<Double> apiOpticiansalecontrollerBalance() {
        OpticianSaleController bean = opticianSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
