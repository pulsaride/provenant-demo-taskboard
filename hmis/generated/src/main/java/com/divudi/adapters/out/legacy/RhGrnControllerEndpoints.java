package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnController;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import java.util.Date;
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
public class RhGrnControllerEndpoints {

    private final ObjectProvider<GrnController> grnControllerProvider;

    public RhGrnControllerEndpoints(ObjectProvider<GrnController> grnControllerProvider) {
        this.grnControllerProvider = grnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/closeSelectedPurchaseOrder")
    public ResponseEntity<Void> apiGrncontrollerCloseselectedpurchaseorder() {
        GrnController bean = grnControllerProvider.getObject();
        bean.closeSelectedPurchaseOrder();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnController/invoiceNumber")
    public ResponseEntity<String> apiGrncontrollerInvoicenumber() {
        GrnController bean = grnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/navigateToResive")
    public ResponseEntity<Void> apiGrncontrollerNavigatetoresive() {
        GrnController bean = grnControllerProvider.getObject();
        bean.navigateToResive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/navigateToApproveRecieveGrnPreBill")
    public ResponseEntity<Void> apiGrncontrollerNavigatetoapproverecievegrnprebill() {
        GrnController bean = grnControllerProvider.getObject();
        bean.navigateToApproveRecieveGrnPreBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnController/billExpenses")
    public ResponseEntity<List<GrnControllerBillExpensesView>> apiGrncontrollerBillexpenses() {
        GrnController bean = grnControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getBillExpenses();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toGrnControllerBillExpensesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GrnControllerBillExpensesView(String descreption, GrnControllerBillExpensesItemView item, double netValue) {}

    private static GrnControllerBillExpensesView toGrnControllerBillExpensesView(BillItem source) {
        return source == null ? null : new GrnControllerBillExpensesView(source.getDescreption(), source.getItem() == null ? null : toGrnControllerBillExpensesItemView(source.getItem()), source.getNetValue());
    }

    public record GrnControllerBillExpensesItemView(String name) {}

    private static GrnControllerBillExpensesItemView toGrnControllerBillExpensesItemView(Item source) {
        return source == null ? null : new GrnControllerBillExpensesItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/grnController/difference")
    public ResponseEntity<Double> apiGrncontrollerDifference() {
        GrnController bean = grnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDifference());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/netDiscount")
    public ResponseEntity<Void> apiGrncontrollerNetdiscount(@RequestBody double body) {
        GrnController bean = grnControllerProvider.getObject();
        bean.setDiscount(body);
        bean.netDiscount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnController/insTotal")
    public ResponseEntity<Double> apiGrncontrollerInstotal() {
        GrnController bean = grnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/navigateToEditGrn")
    public ResponseEntity<Void> apiGrncontrollerNavigatetoeditgrn() {
        GrnController bean = grnControllerProvider.getObject();
        bean.navigateToEditGrn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/viewPoList")
    public ResponseEntity<Void> apiGrncontrollerViewpolist() {
        GrnController bean = grnControllerProvider.getObject();
        bean.viewPoList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/navigateToRecieveGrnPreBill")
    public ResponseEntity<Void> apiGrncontrollerNavigatetorecievegrnprebill() {
        GrnController bean = grnControllerProvider.getObject();
        bean.navigateToRecieveGrnPreBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnController/discount")
    public ResponseEntity<Double> apiGrncontrollerDiscount() {
        GrnController bean = grnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/openSelectedPurchaseOrder")
    public ResponseEntity<Void> apiGrncontrollerOpenselectedpurchaseorder() {
        GrnController bean = grnControllerProvider.getObject();
        bean.openSelectedPurchaseOrder();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnController/invoiceDate")
    public ResponseEntity<Date> apiGrncontrollerInvoicedate() {
        GrnController bean = grnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnController/navigateToReceiveWholesale")
    public ResponseEntity<Void> apiGrncontrollerNavigatetoreceivewholesale() {
        GrnController bean = grnControllerProvider.getObject();
        bean.navigateToReceiveWholesale();
        return ResponseEntity.noContent().build();
    }
}
