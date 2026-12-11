package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffTransferFormController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffTransferFormControllerEndpoints {

    private final ObjectProvider<StaffTransferFormController> staffTransferFormControllerProvider;

    public RhStaffTransferFormControllerEndpoints(ObjectProvider<StaffTransferFormController> staffTransferFormControllerProvider) {
        this.staffTransferFormControllerProvider = staffTransferFormControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffTransferFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffTransferFormController/toDate")
    public ResponseEntity<Date> apiStafftransferformcontrollerTodate() {
        StaffTransferFormController bean = staffTransferFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffTransferFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffTransferFormController/fromDate")
    public ResponseEntity<Date> apiStafftransferformcontrollerFromdate() {
        StaffTransferFormController bean = staffTransferFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
