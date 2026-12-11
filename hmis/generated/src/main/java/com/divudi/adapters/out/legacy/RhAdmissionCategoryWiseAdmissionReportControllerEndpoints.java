package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionCategoryWiseAdmissionReportController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.AdmissionCategoryWiseAdmissionDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdmissionCategoryWiseAdmissionReportControllerEndpoints {

    private final ObjectProvider<AdmissionCategoryWiseAdmissionReportController> admissionCategoryWiseAdmissionReportControllerProvider;

    public RhAdmissionCategoryWiseAdmissionReportControllerEndpoints(ObjectProvider<AdmissionCategoryWiseAdmissionReportController> admissionCategoryWiseAdmissionReportControllerProvider) {
        this.admissionCategoryWiseAdmissionReportControllerProvider = admissionCategoryWiseAdmissionReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/toDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerTodate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiAdmissioncategorywiseadmissionreportcontrollerAdmissionstatus() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/dischargeToDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerDischargetodate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/invoiceApprovedFromDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerInvoiceapprovedfromdate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/admissionCategoryWiseAdmissionList")
    public ResponseEntity<List<AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView>> apiAdmissioncategorywiseadmissionreportcontrollerAdmissioncategorywiseadmissionlist() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        List<AdmissionCategoryWiseAdmissionDTO> legacyItems = bean.getAdmissionCategoryWiseAdmissionList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView(double advance, String bhtNo, double billBalance, String categoryName, double discount, double hospitalAmount, double invoiceAmount, double patientAmount, double patientBalance, String patientName, double professionalFees, double sponsorAmount) {}

    private static AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView toAdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView(AdmissionCategoryWiseAdmissionDTO source) {
        return source == null ? null : new AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView(source.getAdvance(), source.getBhtNo(), source.getBillBalance(), source.getCategoryName(), source.getDiscount(), source.getHospitalAmount(), source.getInvoiceAmount(), source.getPatientAmount(), source.getPatientBalance(), source.getPatientName(), source.getProfessionalFees(), source.getSponsorAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/dischargeFromDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerDischargefromdate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/fromDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerFromdate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/invoiceApprovedToDate")
    public ResponseEntity<Date> apiAdmissioncategorywiseadmissionreportcontrollerInvoiceapprovedtodate() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionCategoryWiseAdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionCategoryWiseAdmissionReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiAdmissioncategorywiseadmissionreportcontrollerPaymentmethod() {
        AdmissionCategoryWiseAdmissionReportController bean = admissionCategoryWiseAdmissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }
}
