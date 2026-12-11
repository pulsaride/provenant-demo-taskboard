package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CashRecieveBillController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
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
public class RhCashRecieveBillControllerEndpoints {

    private final ObjectProvider<CashRecieveBillController> cashRecieveBillControllerProvider;

    public RhCashRecieveBillControllerEndpoints(ObjectProvider<CashRecieveBillController> cashRecieveBillControllerProvider) {
        this.cashRecieveBillControllerProvider = cashRecieveBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cashRecieveBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCashrecievebillcontrollerPaymentmethod() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashRecieveBillController/bhtCreditCompanies")
    public ResponseEntity<List<CashRecieveBillControllerBhtCreditCompaniesView>> apiCashrecievebillcontrollerBhtcreditcompanies() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        List<EncounterCreditCompany> legacyItems = bean.getBhtCreditCompanies();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashRecieveBillControllerBhtCreditCompaniesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashRecieveBillControllerBhtCreditCompaniesView(double creditLimit, CashRecieveBillControllerBhtCreditCompaniesInstitutionView institution, String policyNo) {}

    private static CashRecieveBillControllerBhtCreditCompaniesView toCashRecieveBillControllerBhtCreditCompaniesView(EncounterCreditCompany source) {
        return source == null ? null : new CashRecieveBillControllerBhtCreditCompaniesView(source.getCreditLimit(), source.getInstitution() == null ? null : toCashRecieveBillControllerBhtCreditCompaniesInstitutionView(source.getInstitution()), source.getPolicyNo());
    }

    public record CashRecieveBillControllerBhtCreditCompaniesInstitutionView(String name) {}

    private static CashRecieveBillControllerBhtCreditCompaniesInstitutionView toCashRecieveBillControllerBhtCreditCompaniesInstitutionView(Institution source) {
        return source == null ? null : new CashRecieveBillControllerBhtCreditCompaniesInstitutionView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashRecieveBillController/inwardCCFromDate")
    public ResponseEntity<Date> apiCashrecievebillcontrollerInwardccfromdate() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInwardCCFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cashRecieveBillController/comment")
    public ResponseEntity<String> apiCashrecievebillcontrollerComment() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/cashRecieveBillController/navigateToCreditCompanyBillPaymentInward")
    public ResponseEntity<Void> apiCashrecievebillcontrollerNavigatetocreditcompanybillpaymentinward() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        bean.navigateToCreditCompanyBillPaymentInward();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashRecieveBillController/navigateToCancelOpdBill")
    public ResponseEntity<Void> apiCashrecievebillcontrollerNavigatetocancelopdbill() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        bean.navigateToCancelOpdBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashRecieveBillController/inwardCCToDate")
    public ResponseEntity<Date> apiCashrecievebillcontrollerInwardcctodate() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInwardCCToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/cashRecieveBillController/navigateToCreditCompanyBillInward")
    public ResponseEntity<Void> apiCashrecievebillcontrollerNavigatetocreditcompanybillinward() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        bean.navigateToCreditCompanyBillInward();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CashRecieveBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/cashRecieveBillController/makeNull")
    public ResponseEntity<Void> apiCashrecievebillcontrollerMakenull() {
        CashRecieveBillController bean = cashRecieveBillControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
