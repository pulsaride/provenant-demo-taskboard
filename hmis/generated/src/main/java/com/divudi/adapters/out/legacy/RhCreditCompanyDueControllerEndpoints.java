package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.CreditCompanyDueController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCreditCompanyDueControllerEndpoints {

    private final ObjectProvider<CreditCompanyDueController> creditCompanyDueControllerProvider;

    public RhCreditCompanyDueControllerEndpoints(ObjectProvider<CreditCompanyDueController> creditCompanyDueControllerProvider) {
        this.creditCompanyDueControllerProvider = creditCompanyDueControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyDueController/createAgeTable")
    public ResponseEntity<Void> apiCreditcompanyduecontrollerCreateagetable() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        bean.createAgeTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/billType")
    public ResponseEntity<String> apiCreditcompanyduecontrollerBilltype() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/billed")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerBilled() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilled());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/creditTotal")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerCredittotal() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditTotal());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/creditCompanyDueController/patientDueExportTitle -> com.divudi.bean.common.CreditCompanyDueController.getPatientDueExportTitle)
    @GetMapping("/api/creditCompanyDueController/patientDueExportTitle")
    public ResponseEntity<?> apiCreditcompanyduecontrollerPatientdueexporttitle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/creditCompanyDueController/patientDueExportTitle (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/finalTotal")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerFinaltotal() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/creditCompanyAgeTotal1")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerCreditcompanyagetotal1() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyAgeTotal1());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/creditCompanyAgeTotal4")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerCreditcompanyagetotal4() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyAgeTotal4());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/paidByCompany")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerPaidbycompany() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/creditCompanyAgeTotal3")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerCreditcompanyagetotal3() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyAgeTotal3());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/creditCompanyAgeTotal2")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerCreditcompanyagetotal2() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyAgeTotal2());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/payableByPatient")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerPayablebypatient() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPayableByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/dateBasis")
    public ResponseEntity<String> apiCreditcompanyduecontrollerDatebasis() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyDueController/makeNull")
    public ResponseEntity<Void> apiCreditcompanyduecontrollerMakenull() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCreditcompanyduecontrollerPaymentmethod() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/paidByPatient")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerPaidbypatient() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByPatient());
    }

    // TODO(endpoint: served_getter_body_stubbed: /api/creditCompanyDueController/fromDate -> com.divudi.bean.common.CreditCompanyDueController.getFromDate)
    @GetMapping("/api/creditCompanyDueController/fromDate")
    public ResponseEntity<?> apiCreditcompanyduecontrollerFromdate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/creditCompanyDueController/fromDate (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/finalPaidTotal")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerFinalpaidtotal() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyDueController/createAgeTablePharmacy")
    public ResponseEntity<Void> apiCreditcompanyduecontrollerCreateagetablepharmacy() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        bean.createAgeTablePharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/payableByCompany")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerPayablebycompany() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPayableByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/visitType")
    public ResponseEntity<String> apiCreditcompanyduecontrollerVisittype() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/gopAmount")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerGopamount() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGopAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/dueByCompany")
    public ResponseEntity<Double> apiCreditcompanyduecontrollerDuebycompany() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDueByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyDueController/createAgeAccessTable")
    public ResponseEntity<Void> apiCreditcompanyduecontrollerCreateageaccesstable() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        bean.createAgeAccessTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CreditCompanyDueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDueController/toDate")
    public ResponseEntity<Date> apiCreditcompanyduecontrollerTodate() {
        CreditCompanyDueController bean = creditCompanyDueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
