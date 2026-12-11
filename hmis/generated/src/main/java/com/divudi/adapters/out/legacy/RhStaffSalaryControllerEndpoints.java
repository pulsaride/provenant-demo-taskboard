package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.SalaryCycleController;
import com.divudi.adapters.out.legacy.bean.hr.StaffSalaryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffSalaryControllerEndpoints {

    private final ObjectProvider<SalaryCycleController> salaryCycleControllerProvider;
    private final ObjectProvider<StaffSalaryController> staffSalaryControllerProvider;

    public RhStaffSalaryControllerEndpoints(ObjectProvider<SalaryCycleController> salaryCycleControllerProvider, ObjectProvider<StaffSalaryController> staffSalaryControllerProvider) {
        this.salaryCycleControllerProvider = salaryCycleControllerProvider;
        this.staffSalaryControllerProvider = staffSalaryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffSalaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffSalaryController/navigateToSalaryPrint")
    public ResponseEntity<Void> apiStaffsalarycontrollerNavigatetosalaryprint() {
        StaffSalaryController bean = staffSalaryControllerProvider.getObject();
        bean.navigateToSalaryPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffSalaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffSalaryController/navigateToSalary")
    public ResponseEntity<Void> apiStaffsalarycontrollerNavigatetosalary() {
        StaffSalaryController bean = staffSalaryControllerProvider.getObject();
        bean.navigateToSalary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffSalaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffSalaryController/generateForCheck")
    public ResponseEntity<Void> apiStaffsalarycontrollerGenerateforcheck(@RequestBody StaffSalaryControllerGenerateForCheckRequest body) {
        StaffSalaryController bean = staffSalaryControllerProvider.getObject();
        SalaryCycleController salaryCycleControllerBean = salaryCycleControllerProvider.getObject();
        var convertedSalaryCycle = SalaryCycleEntityConverter.asObject(body.salaryCycle(), salaryCycleControllerBean);
        {
            var allowedOptions = salaryCycleControllerBean.getSalaryCycles();
            if (convertedSalaryCycle != null && (allowedOptions == null || !allowedOptions.contains(convertedSalaryCycle))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSalaryCycle(convertedSalaryCycle);
        bean.generateForCheck();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffSalaryControllerGenerateForCheckRequest(String salaryCycle) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffSalaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffSalaryController/navigateToSalarySpecial")
    public ResponseEntity<Void> apiStaffsalarycontrollerNavigatetosalaryspecial() {
        StaffSalaryController bean = staffSalaryControllerProvider.getObject();
        bean.navigateToSalarySpecial();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffSalaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffSalaryController/navigateToSalaryAdvance")
    public ResponseEntity<Void> apiStaffsalarycontrollerNavigatetosalaryadvance() {
        StaffSalaryController bean = staffSalaryControllerProvider.getObject();
        bean.navigateToSalaryAdvance();
        return ResponseEntity.noContent().build();
    }
}
