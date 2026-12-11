package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ReferringDoctorSaleReportController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.ReferringDoctorSaleBillDTO;
import com.divudi.core.data.dto.ReferringDoctorSaleItemDTO;
import com.divudi.domain.core.data.dto.ReferringDoctorSaleSummaryDTO;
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
public class RhReferringDoctorSaleReportControllerEndpoints {

    private final ObjectProvider<ReferringDoctorSaleReportController> referringDoctorSaleReportControllerProvider;

    public RhReferringDoctorSaleReportControllerEndpoints(ObjectProvider<ReferringDoctorSaleReportController> referringDoctorSaleReportControllerProvider) {
        this.referringDoctorSaleReportControllerProvider = referringDoctorSaleReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiReferringdoctorsalereportcontrollerPaymentmethod() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/billRows")
    public ResponseEntity<List<ReferringDoctorSaleReportControllerBillRowsView>> apiReferringdoctorsalereportcontrollerBillrows() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        List<ReferringDoctorSaleBillDTO> legacyItems = bean.getBillRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReferringDoctorSaleReportControllerBillRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReferringDoctorSaleReportControllerBillRowsView(Long billId, String billNo, String billTypeLabel, String createdAt, String departmentName, Double discount, String doctorName, Double grossTotal, Double netTotal, String patientName, PaymentMethod paymentMethod, String rowType) {}

    private static ReferringDoctorSaleReportControllerBillRowsView toReferringDoctorSaleReportControllerBillRowsView(ReferringDoctorSaleBillDTO source) {
        return source == null ? null : new ReferringDoctorSaleReportControllerBillRowsView(source.getBillId(), source.getBillNo(), source.getBillTypeLabel(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDepartmentName(), source.getDiscount(), source.getDoctorName(), source.getGrossTotal(), source.getNetTotal(), source.getPatientName(), source.getPaymentMethod(), source.getRowType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/referringDoctorSaleReportController/navigateToReferringDoctorSaleReport")
    public ResponseEntity<Void> apiReferringdoctorsalereportcontrollerNavigatetoreferringdoctorsalereport() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        bean.navigateToReferringDoctorSaleReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/toDate")
    public ResponseEntity<Date> apiReferringdoctorsalereportcontrollerTodate() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/fromDate")
    public ResponseEntity<Date> apiReferringdoctorsalereportcontrollerFromdate() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/onlyWithoutDoctor")
    public ResponseEntity<Boolean> apiReferringdoctorsalereportcontrollerOnlywithoutdoctor() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyWithoutDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/summaryRows")
    public ResponseEntity<List<ReferringDoctorSaleReportControllerSummaryRowsView>> apiReferringdoctorsalereportcontrollerSummaryrows() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        List<ReferringDoctorSaleSummaryDTO> legacyItems = bean.getSummaryRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReferringDoctorSaleReportControllerSummaryRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReferringDoctorSaleReportControllerSummaryRowsView(long cancelCount, double cancelValue, Long doctorId, String doctorName, double netValue, long returnCount, double returnValue, long saleCount, double saleDiscount, double saleGross, double saleNet) {}

    private static ReferringDoctorSaleReportControllerSummaryRowsView toReferringDoctorSaleReportControllerSummaryRowsView(ReferringDoctorSaleSummaryDTO source) {
        return source == null ? null : new ReferringDoctorSaleReportControllerSummaryRowsView(source.getCancelCount(), source.getCancelValue(), source.getDoctorId(), source.getDoctorName(), source.getNetValue(), source.getReturnCount(), source.getReturnValue(), source.getSaleCount(), source.getSaleDiscount(), source.getSaleGross(), source.getSaleNet());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReferringDoctorSaleReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/referringDoctorSaleReportController/itemRows")
    public ResponseEntity<List<ReferringDoctorSaleReportControllerItemRowsView>> apiReferringdoctorsalereportcontrollerItemrows() {
        ReferringDoctorSaleReportController bean = referringDoctorSaleReportControllerProvider.getObject();
        List<ReferringDoctorSaleItemDTO> legacyItems = bean.getItemRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReferringDoctorSaleReportControllerItemRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReferringDoctorSaleReportControllerItemRowsView(String doctorName, String itemName, Double netValue, Double quantity) {}

    private static ReferringDoctorSaleReportControllerItemRowsView toReferringDoctorSaleReportControllerItemRowsView(ReferringDoctorSaleItemDTO source) {
        return source == null ? null : new ReferringDoctorSaleReportControllerItemRowsView(source.getDoctorName(), source.getItemName(), source.getNetValue(), source.getQuantity());
    }
}
