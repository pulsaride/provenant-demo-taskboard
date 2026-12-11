package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreSelfSearchController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.lab.CollectingCentreBillingType;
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
public class RhCollectingCentreSelfSearchControllerEndpoints {

    private final ObjectProvider<CollectingCentreSelfSearchController> collectingCentreSelfSearchControllerProvider;

    public RhCollectingCentreSelfSearchControllerEndpoints(ObjectProvider<CollectingCentreSelfSearchController> collectingCentreSelfSearchControllerProvider) {
        this.collectingCentreSelfSearchControllerProvider = collectingCentreSelfSearchControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfSearchController/toDate")
    public ResponseEntity<Date> apiCollectingcentreselfsearchcontrollerTodate() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfSearchController/refundBill")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerRefundbill() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.refundBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/collectingCentreSelfSearchController/navigateBackToSearchBills")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerNavigatebacktosearchbills() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.navigateBackToSearchBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfSearchController/cancelBill")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerCancelbill() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.cancelBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfSearchController/ccBillingType")
    public ResponseEntity<CollectingCentreBillingType> apiCollectingcentreselfsearchcontrollerCcbillingtype() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcBillingType());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfSearchController/navigateToOriginalBillPrint")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerNavigatetooriginalbillprint() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.navigateToOriginalBillPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfSearchController/navigateToCancelBill")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerNavigatetocancelbill() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.navigateToCancelBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/collectingCentreSelfSearchController/navigateToRefundBill")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerNavigatetorefundbill() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.navigateToRefundBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfSearchController/ccBillingTypes")
    public ResponseEntity<List<Map<String, String>>> apiCollectingcentreselfsearchcontrollerCcbillingtypes() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        var optionSource = bean.getCcBillingTypes();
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

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfSearchController/searchKeyword")
    public ResponseEntity<CollectingCentreSelfSearchControllerSearchKeywordView> apiCollectingcentreselfsearchcontrollerSearchkeyword() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        return ResponseEntity.ok(toCollectingCentreSelfSearchControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CollectingCentreSelfSearchControllerSearchKeywordView(String billNo, String patientName, String patientPhone) {}

    private static CollectingCentreSelfSearchControllerSearchKeywordView toCollectingCentreSelfSearchControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new CollectingCentreSelfSearchControllerSearchKeywordView(source.getBillNo(), source.getPatientName(), source.getPatientPhone());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfSearchController/navigateToSearchBills")
    public ResponseEntity<Void> apiCollectingcentreselfsearchcontrollerNavigatetosearchbills() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        bean.navigateToSearchBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfSearchController/fromDate")
    public ResponseEntity<Date> apiCollectingcentreselfsearchcontrollerFromdate() {
        CollectingCentreSelfSearchController bean = collectingCentreSelfSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
