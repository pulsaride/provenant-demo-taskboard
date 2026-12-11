package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PrescriptionListController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.ReferringDoctorSaleBillDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPrescriptionListControllerEndpoints {

    private final ObjectProvider<PrescriptionListController> prescriptionListControllerProvider;
    private final ApplicationGates gates;

    public RhPrescriptionListControllerEndpoints(ObjectProvider<PrescriptionListController> prescriptionListControllerProvider, ApplicationGates gates) {
        this.prescriptionListControllerProvider = prescriptionListControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PrescriptionListController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/prescriptionListController/rows")
    public ResponseEntity<List<PrescriptionListControllerRowsView>> apiPrescriptionlistcontrollerRows() {
        PrescriptionListController bean = prescriptionListControllerProvider.getObject();
        List<ReferringDoctorSaleBillDTO> legacyItems = bean.getRows();
        boolean g703 = gates.g703();
        boolean g704 = gates.g704();
        boolean g705 = gates.g705();
        boolean g706 = gates.g706();
        boolean g707 = gates.g707();
        boolean g708 = gates.g708();
        boolean g709 = gates.g709();
        boolean g710 = gates.g710();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPrescriptionListControllerRowsView(legacyItem, g703, g704, g705, g706, g707, g708, g709, g710)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PrescriptionListControllerRowsView(Long billId, String billNo, String createdAt, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentName, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) String doctorName, @JsonInclude(JsonInclude.Include.NON_NULL) Double grossTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) String patientName, @JsonInclude(JsonInclude.Include.NON_NULL) PaymentMethod paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) String rowType) {}

    private static PrescriptionListControllerRowsView toPrescriptionListControllerRowsView(ReferringDoctorSaleBillDTO source, boolean g703, boolean g704, boolean g705, boolean g706, boolean g707, boolean g708, boolean g709, boolean g710) {
        return source == null ? null : new PrescriptionListControllerRowsView(source.getBillId(), source.getBillNo(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), g704 ? (source.getDepartmentName()) : null, g705 ? (source.getDiscount()) : null, g706 ? (source.getDoctorName()) : null, g707 ? (source.getGrossTotal()) : null, g708 ? (source.getNetTotal()) : null, g709 ? (source.getPatientName()) : null, g710 ? (source.getPaymentMethod()) : null, g703 ? (source.getRowType()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PrescriptionListController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/prescriptionListController/fromDate")
    public ResponseEntity<Date> apiPrescriptionlistcontrollerFromdate() {
        PrescriptionListController bean = prescriptionListControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PrescriptionListController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/prescriptionListController/navigateToPrescriptionList")
    public ResponseEntity<Void> apiPrescriptionlistcontrollerNavigatetoprescriptionlist() {
        PrescriptionListController bean = prescriptionListControllerProvider.getObject();
        bean.navigateToPrescriptionList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PrescriptionListController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/prescriptionListController/onlyWithoutDoctor")
    public ResponseEntity<Boolean> apiPrescriptionlistcontrollerOnlywithoutdoctor() {
        PrescriptionListController bean = prescriptionListControllerProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyWithoutDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PrescriptionListController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/prescriptionListController/toDate")
    public ResponseEntity<Date> apiPrescriptionlistcontrollerTodate() {
        PrescriptionListController bean = prescriptionListControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
