package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.OpdPreBillController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdPreBillControllerEndpoints {

    private final ObjectProvider<OpdPreBillController> opdPreBillControllerProvider;

    public RhOpdPreBillControllerEndpoints(ObjectProvider<OpdPreBillController> opdPreBillControllerProvider) {
        this.opdPreBillControllerProvider = opdPreBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreBillController/prepareNewBill")
    public ResponseEntity<Void> apiOpdprebillcontrollerPreparenewbill() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        bean.prepareNewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/searchKeyword")
    public ResponseEntity<OpdPreBillControllerSearchKeywordView> apiOpdprebillcontrollerSearchkeyword() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(toOpdPreBillControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdPreBillControllerSearchKeywordView(String billNo, String netTotal, String patientName, String total) {}

    private static OpdPreBillControllerSearchKeywordView toOpdPreBillControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new OpdPreBillControllerSearchKeywordView(source.getBillNo(), source.getNetTotal(), source.getPatientName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/comment")
    public ResponseEntity<String> apiOpdprebillcontrollerComment() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreBillController/cancellAll")
    public ResponseEntity<Void> apiOpdprebillcontrollerCancellall() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        bean.cancellAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreBillController/navigateToBillingForCashierFromMenu")
    public ResponseEntity<Void> apiOpdprebillcontrollerNavigatetobillingforcashierfrommenu() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        bean.navigateToBillingForCashierFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/total")
    public ResponseEntity<Double> apiOpdprebillcontrollerTotal() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/toDate")
    public ResponseEntity<Date> apiOpdprebillcontrollerTodate() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/netTotal")
    public ResponseEntity<Double> apiOpdprebillcontrollerNettotal() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/fromDate")
    public ResponseEntity<Date> apiOpdprebillcontrollerFromdate() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/discount")
    public ResponseEntity<Double> apiOpdprebillcontrollerDiscount() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillController/sessionDate")
    public ResponseEntity<Date> apiOpdprebillcontrollerSessiondate() {
        OpdPreBillController bean = opdPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionDate());
    }
}
