package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.optician.OpticianRepairBillController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpticianRepairBillControllerEndpoints {

    private final ObjectProvider<OpticianRepairBillController> opticianRepairBillControllerProvider;

    public RhOpticianRepairBillControllerEndpoints(ObjectProvider<OpticianRepairBillController> opticianRepairBillControllerProvider) {
        this.opticianRepairBillControllerProvider = opticianRepairBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianRepairBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianRepairBillController/navigateToNewOpdBill")
    public ResponseEntity<Void> apiOpticianrepairbillcontrollerNavigatetonewopdbill() {
        OpticianRepairBillController bean = opticianRepairBillControllerProvider.getObject();
        bean.navigateToNewOpdBill();
        return ResponseEntity.noContent().build();
    }
}
