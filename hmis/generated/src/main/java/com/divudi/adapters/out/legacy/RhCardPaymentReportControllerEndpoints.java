package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.CardPaymentReportController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.CardPaymentReportDTO;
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
public class RhCardPaymentReportControllerEndpoints {

    private final ObjectProvider<CardPaymentReportController> cardPaymentReportControllerProvider;

    public RhCardPaymentReportControllerEndpoints(ObjectProvider<CardPaymentReportController> cardPaymentReportControllerProvider) {
        this.cardPaymentReportControllerProvider = cardPaymentReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCardpaymentreportcontrollerPaymentmethod() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/total")
    public ResponseEntity<Double> apiCardpaymentreportcontrollerTotal() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/rows")
    public ResponseEntity<List<CardPaymentReportControllerRowsView>> apiCardpaymentreportcontrollerRows() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        List<CardPaymentReportDTO> legacyItems = bean.getRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCardPaymentReportControllerRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CardPaymentReportControllerRowsView(String bankName, @JsonInclude(JsonInclude.Include.NON_NULL) Long billId, String billNo, String billTypeLabel, String cashierName, String comments, String departmentName, double paidValue, String patientName, String paymentDate, String paymentMethodLabel, String reference) {}

    private static CardPaymentReportControllerRowsView toCardPaymentReportControllerRowsView(CardPaymentReportDTO source) {
        return source == null ? null : new CardPaymentReportControllerRowsView(source.getBankName(), null, source.getBillNo(), source.getBillTypeLabel(), source.getCashierName(), source.getComments(), source.getDepartmentName(), source.getPaidValue(), source.getPatientName(), source.getPaymentDate() == null ? "" : String.valueOf(source.getPaymentDate()), source.getPaymentMethodLabel(), source.getReference());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/cardPaymentReportController/navigateToCardPaymentReport")
    public ResponseEntity<Void> apiCardpaymentreportcontrollerNavigatetocardpaymentreport() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        bean.navigateToCardPaymentReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/billTypeAtomic")
    public ResponseEntity<BillTypeAtomic> apiCardpaymentreportcontrollerBilltypeatomic() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypeAtomic());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/fromDate")
    public ResponseEntity<Date> apiCardpaymentreportcontrollerFromdate() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CardPaymentReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cardPaymentReportController/toDate")
    public ResponseEntity<Date> apiCardpaymentreportcontrollerTodate() {
        CardPaymentReportController bean = cardPaymentReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
