package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BillController;
import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillControllerEndpoints {

    private final ObjectProvider<BillController> billControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ApplicationGates gates;

    public RhBillControllerEndpoints(ObjectProvider<BillController> billControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ApplicationGates gates) {
        this.billControllerProvider = billControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/title~1")
    public ResponseEntity<List<Map<String, String>>> apiBillcontrollerTitle1() {
        BillController bean = billControllerProvider.getObject();
        var optionSource = bean.getTitle();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/netTotal")
    public ResponseEntity<Double> apiBillcontrollerNettotal() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/billIdToAssignBillItems")
    public ResponseEntity<Long> apiBillcontrollerBillidtoassignbillitems() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillIdToAssignBillItems());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/fixReferancesInPharmacyGrnReturns")
    public ResponseEntity<Void> apiBillcontrollerFixreferancesinpharmacygrnreturns() {
        BillController bean = billControllerProvider.getObject();
        bean.fixReferancesInPharmacyGrnReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/sex")
    public ResponseEntity<List<Map<String, String>>> apiBillcontrollerSex() {
        BillController bean = billControllerProvider.getObject();
        var optionSource = bean.getSex();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/comment")
    public ResponseEntity<String> apiBillcontrollerComment() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/navigateToBillById")
    public ResponseEntity<Void> apiBillcontrollerNavigatetobillbyid(@RequestParam(name = "billId", required = true) Long billId) {
        BillController bean = billControllerProvider.getObject();
        bean.navigateToBillById(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/navigateToCancelOpdBatchBill")
    public ResponseEntity<Void> apiBillcontrollerNavigatetocancelopdbatchbill() {
        BillController bean = billControllerProvider.getObject();
        bean.navigateToCancelOpdBatchBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/changeListener")
    public ResponseEntity<Void> apiBillcontrollerChangelistener(@RequestBody PaymentMethod body) {
        BillController bean = billControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.changeListener();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/fromDate")
    public ResponseEntity<Date> apiBillcontrollerFromdate() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/addMissingBillTypeAtomics")
    public ResponseEntity<Void> apiBillcontrollerAddmissingbilltypeatomics() {
        BillController bean = billControllerProvider.getObject();
        bean.addMissingBillTypeAtomics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/discount")
    public ResponseEntity<Double> apiBillcontrollerDiscount() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBillcontrollerPaymentmethod() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/saveBillPharmacyCredit")
    public ResponseEntity<Void> apiBillcontrollerSavebillpharmacycredit(@RequestBody BillControllerSaveBillPharmacyCreditRequest body) {
        BillController bean = billControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComment(body.comment());
        bean.setOpdPaymentCredit(body.opdPaymentCredit());
        bean.setPaymentMethod(body.paymentMethod());
        bean.saveBillPharmacyCredit();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillControllerSaveBillPharmacyCreditRequest(String comment, double opdPaymentCredit, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY")
    public ResponseEntity<Void> apiBillcontrollerFixtotalinpharmacyRetailSaleReturnItemsOnly() {
        BillController bean = billControllerProvider.getObject();
        bean.fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY")
    public ResponseEntity<Void> apiBillcontrollerCorrectbillitemratesinpharmacyRetailSaleReturnItemsOnly() {
        BillController bean = billControllerProvider.getObject();
        bean.correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/addMissingValuesForCcCancellationBillItems")
    public ResponseEntity<Void> apiBillcontrollerAddmissingvaluesforcccancellationbillitems() {
        BillController bean = billControllerProvider.getObject();
        bean.addMissingValuesForCcCancellationBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/title~2")
    public ResponseEntity<List<Map<String, String>>> apiBillcontrollerTitle2() {
        BillController bean = billControllerProvider.getObject();
        var optionSource = bean.getTitle();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/opdPaymentCredit")
    public ResponseEntity<Double> apiBillcontrollerOpdpaymentcredit() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOpdPaymentCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills")
    public ResponseEntity<Void> apiBillcontrollerConvertpharmaceuticalbillitemreferancefromerronouslyrecordedpharmacyretailsalecancellationprebilltopharmacyretailsaleprebillforallbills() {
        BillController bean = billControllerProvider.getObject();
        bean.convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/clearPharmacy")
    public ResponseEntity<Void> apiBillcontrollerClearpharmacy(@RequestBody BillControllerClearPharmacyRequest body) {
        BillController bean = billControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        if (gates.g14()) {
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g2();
        if (gates.g14() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setComment(body.comment()); }
        if (gates.g14() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setOpdPaymentCredit(body.opdPaymentCredit()); }
        if (gates.g14() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setPaymentMethod(body.paymentMethod()); }
        bean.clearPharmacy();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillControllerClearPharmacyRequest(String comment, double opdPaymentCredit, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/billType")
    public ResponseEntity<BillType> apiBillcontrollerBilltype() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN")
    public ResponseEntity<Void> apiBillcontrollerCorrectbillitemratesindirectIssueInwardMedicineReturn() {
        BillController bean = billControllerProvider.getObject();
        bean.correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS")
    public ResponseEntity<Void> apiBillcontrollerFixtotalinpharmacyRetailSaleReturnItemsAndPayments() {
        BillController bean = billControllerProvider.getObject();
        bean.fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/grosTotal")
    public ResponseEntity<Double> apiBillcontrollerGrostotal() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrosTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/output")
    public ResponseEntity<String> apiBillcontrollerOutput() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOutput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/addMissingRefundStatusForCcRefunds")
    public ResponseEntity<Void> apiBillcontrollerAddmissingrefundstatusforccrefunds() {
        BillController bean = billControllerProvider.getObject();
        bean.addMissingRefundStatusForCcRefunds();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billController/prepareNewBill")
    public ResponseEntity<Void> apiBillcontrollerPreparenewbill() {
        BillController bean = billControllerProvider.getObject();
        bean.prepareNewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billController/toDate")
    public ResponseEntity<Date> apiBillcontrollerTodate() {
        BillController bean = billControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
