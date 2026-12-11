package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffLoanController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffLoanControllerEndpoints {

    private final ObjectProvider<StaffLoanController> staffLoanControllerProvider;

    public RhStaffLoanControllerEndpoints(ObjectProvider<StaffLoanController> staffLoanControllerProvider) {
        this.staffLoanControllerProvider = staffLoanControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffLoanController/makeNull")
    public ResponseEntity<Void> apiStaffloancontrollerMakenull() {
        StaffLoanController bean = staffLoanControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLoanController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLoanController/fromDate")
    public ResponseEntity<Date> apiStaffloancontrollerFromdate() {
        StaffLoanController bean = staffLoanControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
