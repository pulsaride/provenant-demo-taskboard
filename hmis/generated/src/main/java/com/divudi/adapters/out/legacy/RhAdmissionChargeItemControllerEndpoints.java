package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionChargeItemController;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdmissionChargeItemControllerEndpoints {

    private final ObjectProvider<AdmissionChargeItemController> admissionChargeItemControllerProvider;

    public RhAdmissionChargeItemControllerEndpoints(ObjectProvider<AdmissionChargeItemController> admissionChargeItemControllerProvider) {
        this.admissionChargeItemControllerProvider = admissionChargeItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionChargeItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionChargeItemController/filterPaymentMethod")
    public ResponseEntity<PaymentMethod> apiAdmissionchargeitemcontrollerFilterpaymentmethod() {
        AdmissionChargeItemController bean = admissionChargeItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFilterPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionChargeItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionChargeItemController/navigateToManageAdmissionCharges")
    public ResponseEntity<Void> apiAdmissionchargeitemcontrollerNavigatetomanageadmissioncharges() {
        AdmissionChargeItemController bean = admissionChargeItemControllerProvider.getObject();
        bean.navigateToManageAdmissionCharges();
        return ResponseEntity.noContent().build();
    }
}
