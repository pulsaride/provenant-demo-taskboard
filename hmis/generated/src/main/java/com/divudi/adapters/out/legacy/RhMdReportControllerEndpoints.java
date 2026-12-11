package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.MdReportController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMdReportControllerEndpoints {

    private final ObjectProvider<MdReportController> mdReportControllerProvider;

    public RhMdReportControllerEndpoints(ObjectProvider<MdReportController> mdReportControllerProvider) {
        this.mdReportControllerProvider = mdReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/mdReportController/fromDate")
    public ResponseEntity<Date> apiMdreportcontrollerFromdate() {
        MdReportController bean = mdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/mdReportController/toDate")
    public ResponseEntity<Date> apiMdreportcontrollerTodate() {
        MdReportController bean = mdReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/mdReportController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiMdreportcontrollerPaymentmethods() {
        MdReportController bean = mdReportControllerProvider.getObject();
        var optionSource = bean.getPaymentMethods();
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

    // delegates to the retained backing bean com.divudi.bean.report.MdReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/mdReportController/makeNull")
    public ResponseEntity<Void> apiMdreportcontrollerMakenull() {
        MdReportController bean = mdReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
