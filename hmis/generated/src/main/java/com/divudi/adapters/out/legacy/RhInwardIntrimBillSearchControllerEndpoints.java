package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardIntrimBillSearchController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.InwardIntrimBillSearchDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardIntrimBillSearchControllerEndpoints {

    private final ObjectProvider<InwardIntrimBillSearchController> inwardIntrimBillSearchControllerProvider;

    public RhInwardIntrimBillSearchControllerEndpoints(ObjectProvider<InwardIntrimBillSearchController> inwardIntrimBillSearchControllerProvider) {
        this.inwardIntrimBillSearchControllerProvider = inwardIntrimBillSearchControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardintrimbillsearchcontrollerAdmissionstatus() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/occupation")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerOccupation() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOccupation());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/patientPhone")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerPatientphone() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientPhone());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/billNo")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerBillno() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/bhtNo")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerBhtno() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/patientName")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerPatientname() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/mrnOrPhn")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerMrnorphn() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMrnOrPhn());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/fromDate")
    public ResponseEntity<Date> apiInwardintrimbillsearchcontrollerFromdate() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/toDate")
    public ResponseEntity<Date> apiInwardintrimbillsearchcontrollerTodate() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/results")
    public ResponseEntity<List<InwardIntrimBillSearchControllerResultsView>> apiInwardintrimbillsearchcontrollerResults() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        List<InwardIntrimBillSearchDTO> legacyItems = bean.getResults();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardIntrimBillSearchControllerResultsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardIntrimBillSearchControllerResultsView(String bhtNo, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledByName, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledComments, String createdAt, String createrName, String deptId, Long id, String patientName, PaymentMethod paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) String refundedComments, Double total) {}

    private static InwardIntrimBillSearchControllerResultsView toInwardIntrimBillSearchControllerResultsView(InwardIntrimBillSearchDTO source) {
        return source == null ? null : new InwardIntrimBillSearchControllerResultsView(source.getBhtNo(), null, null, null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreaterName(), source.getDeptId(), source.getId(), source.getPatientName(), source.getPaymentMethod(), null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardIntrimBillSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardIntrimBillSearchController/patientIdentityNumber")
    public ResponseEntity<String> apiInwardintrimbillsearchcontrollerPatientidentitynumber() {
        InwardIntrimBillSearchController bean = inwardIntrimBillSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientIdentityNumber());
    }
}
