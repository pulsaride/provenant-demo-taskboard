package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyRefundForItemReturnsController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyRefundBillDTO;
import com.divudi.core.entity.Bill;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhPharmacyRefundForItemReturnsControllerEndpoints {

    private final ObjectProvider<PharmacyRefundForItemReturnsController> pharmacyRefundForItemReturnsControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacyRefundForItemReturnsControllerEndpoints(ObjectProvider<PharmacyRefundForItemReturnsController> pharmacyRefundForItemReturnsControllerProvider, ApplicationGates gates) {
        this.pharmacyRefundForItemReturnsControllerProvider = pharmacyRefundForItemReturnsControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/fromDate")
    public ResponseEntity<Date> apiPharmacyrefundforitemreturnscontrollerFromdate() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/refundBill")
    public ResponseEntity<PharmacyRefundForItemReturnsControllerRefundBillView> apiPharmacyrefundforitemreturnscontrollerRefundbill() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyRefundForItemReturnsControllerRefundBillView(bean.getRefundBill(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyRefundForItemReturnsControllerRefundBillView(@JsonInclude(JsonInclude.Include.NON_NULL) String deptId, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, PaymentMethod paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) Double total) {}

    private static PharmacyRefundForItemReturnsControllerRefundBillView toPharmacyRefundForItemReturnsControllerRefundBillView(Bill source, ApplicationGates gates) {
        return source == null ? null : new PharmacyRefundForItemReturnsControllerRefundBillView(gates.g337() ? (source.getDeptId()) : null, gates.g337() ? (source.getDiscount()) : null, gates.g337() ? (source.getNetTotal()) : null, source.getPaymentMethod(), gates.g337() ? (source.getTotal()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/searchKeyword")
    public ResponseEntity<PharmacyRefundForItemReturnsControllerSearchKeywordView> apiPharmacyrefundforitemreturnscontrollerSearchkeyword() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyRefundForItemReturnsControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyRefundForItemReturnsControllerSearchKeywordView(String billNo, String netTotal, String patientName, String total) {}

    private static PharmacyRefundForItemReturnsControllerSearchKeywordView toPharmacyRefundForItemReturnsControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new PharmacyRefundForItemReturnsControllerSearchKeywordView(source.getBillNo(), source.getNetTotal(), source.getPatientName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/billDTOs")
    public ResponseEntity<List<PharmacyRefundForItemReturnsControllerBillDTOsView>> apiPharmacyrefundforitemreturnscontrollerBilldtos() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        List<PharmacyRefundBillDTO> legacyItems = bean.getBillDTOs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyRefundForItemReturnsControllerBillDTOsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyRefundForItemReturnsControllerBillDTOsView(Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatorName, String createdAt, String creatorName, String deptId, Long id, Double netTotal, Boolean paid, @JsonInclude(JsonInclude.Include.NON_NULL) String paidBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String paidBillCreatorName, @JsonInclude(JsonInclude.Include.NON_NULL) PaymentMethod paymentMethod) {}

    private static PharmacyRefundForItemReturnsControllerBillDTOsView toPharmacyRefundForItemReturnsControllerBillDTOsView(PharmacyRefundBillDTO source) {
        return source == null ? null : new PharmacyRefundForItemReturnsControllerBillDTOsView(source.getCancelled(), null, null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatorName(), source.getDeptId(), source.getId(), source.getNetTotal(), source.getPaid(), null, null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/refundComment")
    public ResponseEntity<String> apiPharmacyrefundforitemreturnscontrollerRefundcomment() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyRefundForItemReturnsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyRefundForItemReturnsController/toDate")
    public ResponseEntity<Date> apiPharmacyrefundforitemreturnscontrollerTodate() {
        PharmacyRefundForItemReturnsController bean = pharmacyRefundForItemReturnsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
