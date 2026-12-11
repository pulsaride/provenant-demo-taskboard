package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.AppointmentRefundController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAppointmentRefundControllerEndpoints {

    private final ObjectProvider<AppointmentRefundController> appointmentRefundControllerProvider;

    public RhAppointmentRefundControllerEndpoints(ObjectProvider<AppointmentRefundController> appointmentRefundControllerProvider) {
        this.appointmentRefundControllerProvider = appointmentRefundControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentRefundController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentRefundController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiAppointmentrefundcontrollerPaymentmethods() {
        AppointmentRefundController bean = appointmentRefundControllerProvider.getObject();
        var optionSource = bean.getPaymentMethods();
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

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentRefundController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentRefundController/originalBillToRefund")
    public ResponseEntity<AppointmentRefundControllerOriginalBillToRefundView> apiAppointmentrefundcontrollerOriginalbilltorefund() {
        AppointmentRefundController bean = appointmentRefundControllerProvider.getObject();
        return ResponseEntity.ok(toAppointmentRefundControllerOriginalBillToRefundView(bean.getOriginalBillToRefund()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AppointmentRefundControllerOriginalBillToRefundView(String deptId, double netTotal) {}

    private static AppointmentRefundControllerOriginalBillToRefundView toAppointmentRefundControllerOriginalBillToRefundView(Bill source) {
        return source == null ? null : new AppointmentRefundControllerOriginalBillToRefundView(source.getDeptId(), source.getNetTotal());
    }
}
