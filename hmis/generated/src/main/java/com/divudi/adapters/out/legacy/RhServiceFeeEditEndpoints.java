package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.ServiceFeeEdit;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhServiceFeeEditEndpoints {

    private final ObjectProvider<ServiceFeeEdit> serviceFeeEditProvider;

    public RhServiceFeeEditEndpoints(ObjectProvider<ServiceFeeEdit> serviceFeeEditProvider) {
        this.serviceFeeEditProvider = serviceFeeEditProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ServiceFeeEdit (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceFeeEdit/billItemNetTotal")
    public ResponseEntity<Double> apiServicefeeeditBillitemnettotal() {
        ServiceFeeEdit bean = serviceFeeEditProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ServiceFeeEdit (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/serviceFeeEdit/billNetTotal")
    public ResponseEntity<Double> apiServicefeeeditBillnettotal() {
        ServiceFeeEdit bean = serviceFeeEditProvider.getObject();
        return ResponseEntity.ok(bean.getBillNetTotal());
    }
}
