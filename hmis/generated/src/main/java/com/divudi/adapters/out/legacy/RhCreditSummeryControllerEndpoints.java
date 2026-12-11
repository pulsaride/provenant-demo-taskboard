package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.CreditSummeryController;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCreditSummeryControllerEndpoints {

    private final ObjectProvider<CreditSummeryController> creditSummeryControllerProvider;

    public RhCreditSummeryControllerEndpoints(ObjectProvider<CreditSummeryController> creditSummeryControllerProvider) {
        this.creditSummeryControllerProvider = creditSummeryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/vatTableOpdCredit")
    public ResponseEntity<List<CreditSummeryControllerVatTableOpdCreditView>> apiCreditsummerycontrollerVattableopdcredit() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        List<String1Value2> legacyItems = bean.getVatTableOpdCredit();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCreditSummeryControllerVatTableOpdCreditView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CreditSummeryControllerVatTableOpdCreditView(String string, double value1) {}

    private static CreditSummeryControllerVatTableOpdCreditView toCreditSummeryControllerVatTableOpdCreditView(String1Value2 source) {
        return source == null ? null : new CreditSummeryControllerVatTableOpdCreditView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/departmentTotalByBillWithVat")
    public ResponseEntity<Double> apiCreditsummerycontrollerDepartmenttotalbybillwithvat() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentTotalByBillWithVat());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/totalVatCalculatedValue")
    public ResponseEntity<Double> apiCreditsummerycontrollerTotalvatcalculatedvalue() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVatCalculatedValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/toDate")
    public ResponseEntity<Date> apiCreditsummerycontrollerTodate() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/fromDate")
    public ResponseEntity<Date> apiCreditsummerycontrollerFromdate() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CreditSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/creditSummeryController/totalVat")
    public ResponseEntity<Double> apiCreditsummerycontrollerTotalvat() {
        CreditSummeryController bean = creditSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVat());
    }
}
