package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.CollectingCentrePaymentController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.light.common.BillLight;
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
public class RhCollectingCentrePaymentControllerEndpoints {

    private final ObjectProvider<CollectingCentrePaymentController> collectingCentrePaymentControllerProvider;

    public RhCollectingCentrePaymentControllerEndpoints(ObjectProvider<CollectingCentrePaymentController> collectingCentrePaymentControllerProvider) {
        this.collectingCentrePaymentControllerProvider = collectingCentrePaymentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/periodCCBillHospitalTotal")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerPeriodccbillhospitaltotal() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPeriodCCBillHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCollectingcentrepaymentcontrollerPaymentmethod() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentrePaymentController/cancelPaymentBill")
    public ResponseEntity<Void> apiCollectingcentrepaymentcontrollerCancelpaymentbill(@RequestBody String body) {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        bean.setComment(body);
        bean.cancelPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/toDate")
    public ResponseEntity<Date> apiCollectingcentrepaymentcontrollerTodate() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/periodCCBillCCFeeTotal")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerPeriodccbillccfeetotal() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPeriodCCBillCCFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentrePaymentController/navigateToSearchCCPaymentBills")
    public ResponseEntity<Void> apiCollectingcentrepaymentcontrollerNavigatetosearchccpaymentbills() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        bean.navigateToSearchCCPaymentBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/selectedCCpaymentBills")
    public ResponseEntity<List<CollectingCentrePaymentControllerSelectedCCpaymentBillsView>> apiCollectingcentrepaymentcontrollerSelectedccpaymentbills() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        List<BillLight> legacyItems = bean.getSelectedCCpaymentBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCollectingCentrePaymentControllerSelectedCCpaymentBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CollectingCentrePaymentControllerSelectedCCpaymentBillsView(String billDate, String billNo, Double ccTotal, Double hospitalTotal, Long id, String patientNameWithTitle, String referenceNumber) {}

    private static CollectingCentrePaymentControllerSelectedCCpaymentBillsView toCollectingCentrePaymentControllerSelectedCCpaymentBillsView(BillLight source) {
        return source == null ? null : new CollectingCentrePaymentControllerSelectedCCpaymentBillsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillNo(), source.getCcTotal(), source.getHospitalTotal(), source.getId(), source.getPatientNameWithTitle(), source.getReferenceNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/totalCCAmount")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerTotalccamount() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCCAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/fromDate")
    public ResponseEntity<Date> apiCollectingcentrepaymentcontrollerFromdate() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentrePaymentController/navigateToCancelCCPaymentBill")
    public ResponseEntity<Void> apiCollectingcentrepaymentcontrollerNavigatetocancelccpaymentbill() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        bean.navigateToCancelCCPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/startingBalanseInCC")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerStartingbalanseincc() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStartingBalanseInCC());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/billNumber")
    public ResponseEntity<String> apiCollectingcentrepaymentcontrollerBillnumber() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/periodPaidAmount")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerPeriodpaidamount() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPeriodPaidAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentrePaymentController/navigateToCCPayment")
    public ResponseEntity<Void> apiCollectingcentrepaymentcontrollerNavigatetoccpayment() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        bean.navigateToCCPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/totalCCReceiveAmount")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerTotalccreceiveamount() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCCReceiveAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/finalEndingBalanseInCC")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerFinalendingbalanseincc() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalEndingBalanseInCC());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/duePaymentAmount")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerDuepaymentamount() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDuePaymentAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/comment")
    public ResponseEntity<String> apiCollectingcentrepaymentcontrollerComment() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CollectingCentrePaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentrePaymentController/payingBalanceAcodingToCCBalabce")
    public ResponseEntity<Double> apiCollectingcentrepaymentcontrollerPayingbalanceacodingtoccbalabce() {
        CollectingCentrePaymentController bean = collectingCentrePaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPayingBalanceAcodingToCCBalabce());
    }
}
