package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardInvoiceJournalController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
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
public class RhInwardInvoiceJournalControllerEndpoints {

    private final ObjectProvider<InwardInvoiceJournalController> inwardInvoiceJournalControllerProvider;

    public RhInwardInvoiceJournalControllerEndpoints(ObjectProvider<InwardInvoiceJournalController> inwardInvoiceJournalControllerProvider) {
        this.inwardInvoiceJournalControllerProvider = inwardInvoiceJournalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardinvoicejournalcontrollerPaymentmethod() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardInvoiceJournalController/allChargeTypes")
    public ResponseEntity<List<InwardChargeType>> apiInwardinvoicejournalcontrollerAllchargetypes() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllChargeTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalChargeTypeDiscount")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalchargetypediscount() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalChargeTypeDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/dateBasis")
    public ResponseEntity<String> apiInwardinvoicejournalcontrollerDatebasis() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalGross")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalgross() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalCreditSettlement")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalcreditsettlement() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCreditSettlement());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalFinalPayment")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalfinalpayment() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalFinalPayment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalDeposit")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotaldeposit() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDeposit());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalAdjustment")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotaladjustment() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalAdjustment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardinvoicejournalcontrollerAdmissionstatus() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/fromDate")
    public ResponseEntity<Date> apiInwardinvoicejournalcontrollerFromdate() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalDiscount")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotaldiscount() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalCreditCompanyDue")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalcreditcompanydue() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCreditCompanyDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalBillLevelDiscount")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalbillleveldiscount() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalBillLevelDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardInvoiceJournalController/makeNull")
    public ResponseEntity<Void> apiInwardinvoicejournalcontrollerMakenull() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalCharges")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalcharges() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCharges());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/toDate")
    public ResponseEntity<Date> apiInwardinvoicejournalcontrollerTodate() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardInvoiceJournalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardInvoiceJournalController/grandTotalServiceCharge")
    public ResponseEntity<Double> apiInwardinvoicejournalcontrollerGrandtotalservicecharge() {
        InwardInvoiceJournalController bean = inwardInvoiceJournalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalServiceCharge());
    }
}
