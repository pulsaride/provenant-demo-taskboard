package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.SaleReturnController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSaleReturnControllerEndpoints {

    private final ObjectProvider<SaleReturnController> saleReturnControllerProvider;

    public RhSaleReturnControllerEndpoints(ObjectProvider<SaleReturnController> saleReturnControllerProvider) {
        this.saleReturnControllerProvider = saleReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SaleReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/saleReturnController/navigateToReturnItemsAndPaymentsForPharmacyRetailSale")
    public ResponseEntity<Void> apiSalereturncontrollerNavigatetoreturnitemsandpaymentsforpharmacyretailsale() {
        SaleReturnController bean = saleReturnControllerProvider.getObject();
        bean.navigateToReturnItemsAndPaymentsForPharmacyRetailSale();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SaleReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/saleReturnController/returnPaymentMethod")
    public ResponseEntity<PaymentMethod> apiSalereturncontrollerReturnpaymentmethod() {
        SaleReturnController bean = saleReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SaleReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/saleReturnController/returnBillcomment")
    public ResponseEntity<String> apiSalereturncontrollerReturnbillcomment() {
        SaleReturnController bean = saleReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnBillcomment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.SaleReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/saleReturnController/returnBill")
    public ResponseEntity<SaleReturnControllerReturnBillView> apiSalereturncontrollerReturnbill() {
        SaleReturnController bean = saleReturnControllerProvider.getObject();
        return ResponseEntity.ok(toSaleReturnControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SaleReturnControllerReturnBillView(double discount, double netTotal, double total) {}

    private static SaleReturnControllerReturnBillView toSaleReturnControllerReturnBillView(Bill source) {
        return source == null ? null : new SaleReturnControllerReturnBillView(source.getDiscount(), source.getNetTotal(), source.getTotal());
    }
}
