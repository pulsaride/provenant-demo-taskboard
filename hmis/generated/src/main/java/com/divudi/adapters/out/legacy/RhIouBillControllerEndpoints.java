package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.IouBillController;
import com.divudi.core.data.Title;
import com.divudi.core.entity.Bill;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhIouBillControllerEndpoints {

    private final ObjectProvider<IouBillController> iouBillControllerProvider;

    public RhIouBillControllerEndpoints(ObjectProvider<IouBillController> iouBillControllerProvider) {
        this.iouBillControllerProvider = iouBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/cancelIouConversion")
    public ResponseEntity<Void> apiIoubillcontrollerCanceliouconversion(@RequestBody String body) {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.setCancellationComment(body);
        bean.cancelIouConversion();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/navigateToIouConversionPaymentReport")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetoiouconversionpaymentreport() {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.navigateToIouConversionPaymentReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/reportToDate")
    public ResponseEntity<Date> apiIoubillcontrollerReporttodate() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/title")
    public ResponseEntity<List<Map<String, String>>> apiIoubillcontrollerTitle() {
        IouBillController bean = iouBillControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/convertSelectedIousToCash")
    public ResponseEntity<Void> apiIoubillcontrollerConvertselectedioustocash(@RequestBody String body) {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.setComment(body);
        bean.convertSelectedIousToCash();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/returnAmount")
    public ResponseEntity<Double> apiIoubillcontrollerReturnamount() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/navigateToSettleIous")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetosettleious() {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.navigateToSettleIous();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/myConversionsToDate")
    public ResponseEntity<Date> apiIoubillcontrollerMyconversionstodate() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyConversionsToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/navigateToMyIouConversions")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetomyiouconversions() {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.navigateToMyIouConversions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/iouBillController/navigateBackToMyIouConversions")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatebacktomyiouconversions(@RequestBody String body) {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.setCancellationComment(body);
        bean.navigateBackToMyIouConversions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/cancellationComment")
    public ResponseEntity<String> apiIoubillcontrollerCancellationcomment() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancellationComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/iouBillController/navigateToConvertIouToCash")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetoconvertioutocash(@RequestBody String body) {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.setComment(body);
        bean.navigateToConvertIouToCash();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/navigateToCreateIou")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetocreateiou() {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.navigateToCreateIou();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/myConversionsFromDate")
    public ResponseEntity<Date> apiIoubillcontrollerMyconversionsfromdate() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyConversionsFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/myIouConversionBills")
    public ResponseEntity<List<IouBillControllerMyIouConversionBillsView>> apiIoubillcontrollerMyiouconversionbills() {
        IouBillController bean = iouBillControllerProvider.getObject();
        List<Bill> legacyItems = bean.getMyIouConversionBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toIouBillControllerMyIouConversionBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record IouBillControllerMyIouConversionBillsView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, String comments, String createdAt, String deptId, double total) {}

    private static IouBillControllerMyIouConversionBillsView toIouBillControllerMyIouConversionBillsView(Bill source) {
        return source == null ? null : new IouBillControllerMyIouConversionBillsView(null, source.getComments(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouBillController/navigateToIouConversionBillReport")
    public ResponseEntity<Void> apiIoubillcontrollerNavigatetoiouconversionbillreport() {
        IouBillController bean = iouBillControllerProvider.getObject();
        bean.navigateToIouConversionBillReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/reportFromDate")
    public ResponseEntity<Date> apiIoubillcontrollerReportfromdate() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouBillController/comment")
    public ResponseEntity<String> apiIoubillcontrollerComment() {
        IouBillController bean = iouBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
