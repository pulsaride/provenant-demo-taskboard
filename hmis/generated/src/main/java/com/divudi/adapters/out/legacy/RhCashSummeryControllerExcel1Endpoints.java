package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.CashSummeryControllerExcel1;
import com.divudi.domain.core.data.table.String1Value1;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCashSummeryControllerExcel1Endpoints {

    private final ObjectProvider<CashSummeryControllerExcel1> cashSummeryControllerExcel1Provider;

    public RhCashSummeryControllerExcel1Endpoints(ObjectProvider<CashSummeryControllerExcel1> cashSummeryControllerExcel1Provider) {
        this.cashSummeryControllerExcel1Provider = cashSummeryControllerExcel1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryControllerExcel1/fromDate")
    public ResponseEntity<Date> apiCashsummerycontrollerexcel1Fromdate() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryControllerExcel1/finalSumery")
    public ResponseEntity<List<CashSummeryControllerExcel1FinalSumeryView>> apiCashsummerycontrollerexcel1Finalsumery() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        List<String1Value1> legacyItems = bean.getFinalSumery();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerExcel1FinalSumeryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerExcel1FinalSumeryView(String string, @JsonInclude(JsonInclude.Include.NON_NULL) Double value) {}

    private static CashSummeryControllerExcel1FinalSumeryView toCashSummeryControllerExcel1FinalSumeryView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerExcel1FinalSumeryView(source.getString(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashSummeryControllerExcel1/pharmacyTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerexcel1Pharmacytotal() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getPharmacyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryControllerExcel1/bankingData")
    public ResponseEntity<List<CashSummeryControllerExcel1BankingDataView>> apiCashsummerycontrollerexcel1Bankingdata() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        List<String1Value1> legacyItems = bean.getBankingData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerExcel1BankingDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerExcel1BankingDataView(String string) {}

    private static CashSummeryControllerExcel1BankingDataView toCashSummeryControllerExcel1BankingDataView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerExcel1BankingDataView(source.getString());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryControllerExcel1/toDate")
    public ResponseEntity<Date> apiCashsummerycontrollerexcel1Todate() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashSummeryControllerExcel1/opdHospitalTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerexcel1Opdhospitaltotal() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getOpdHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashSummeryControllerExcel1/creditCompanyTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerexcel1Creditcompanytotal() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getCreditCompanyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryControllerExcel1/collections2Hos")
    public ResponseEntity<List<CashSummeryControllerExcel1Collections2HosView>> apiCashsummerycontrollerexcel1Collections2hos() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        List<String1Value1> legacyItems = bean.getCollections2Hos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerExcel1Collections2HosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerExcel1Collections2HosView(String string, double value) {}

    private static CashSummeryControllerExcel1Collections2HosView toCashSummeryControllerExcel1Collections2HosView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerExcel1Collections2HosView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryControllerExcel1 (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/cashSummeryControllerExcel1/agentCollectionTot")
    public ResponseEntity<Double> apiCashsummerycontrollerexcel1Agentcollectiontot() {
        CashSummeryControllerExcel1 bean = cashSummeryControllerExcel1Provider.getObject();
        return ResponseEntity.ok(bean.getAgentCollectionTot());
    }
}
