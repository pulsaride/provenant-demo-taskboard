package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.StaffBasicController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffBasicControllerEndpoints {

    private final ObjectProvider<StaffBasicController> staffBasicControllerProvider;

    public RhStaffBasicControllerEndpoints(ObjectProvider<StaffBasicController> staffBasicControllerProvider) {
        this.staffBasicControllerProvider = staffBasicControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrShift")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrshift() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrShift();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrPaysheetComponentSystem")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrpaysheetcomponentsystem() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrPaysheetComponentSystem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrPaysheetComponent")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrpaysheetcomponent() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrPaysheetComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffBasicIndividual")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffbasicindividual() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffBasicIndividual();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffLeaveEntitle")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffleaveentitle() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffLeaveEntitle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/makeItemNul")
    public ResponseEntity<Void> apiStaffbasiccontrollerMakeitemnul() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.makeItemNul();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffpaysheetcomponentallperformanceallovancepercentage() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrHrmVariables")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrhrmvariables() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrHrmVariables();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffBasicController/totalStaffPaySheetComponentValue")
    public ResponseEntity<Double> apiStaffbasiccontrollerTotalstaffpaysheetcomponentvalue() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStaffPaySheetComponentValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/makeNull")
    public ResponseEntity<Void> apiStaffbasiccontrollerMakenull() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffLoanInstallment")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffloaninstallment() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffLoanInstallment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffTransfer")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstafftransfer() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffTransfer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovance")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffpaysheetcomponentallperformanceallovance() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffPaysheetComponentAllPerformanceAllovance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrSalaryCycle")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrsalarycycle() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrSalaryCycle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffRoster")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffroster() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffRoster();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrRoster")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrroster() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrRoster();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffPaysheetComponentAll")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffpaysheetcomponentall() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffPaysheetComponentAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffDesignation")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffdesignation() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffDesignation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrChangeStaff")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrchangestaff() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrChangeStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrPhDate")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrphdate() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrPhDate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffBasicController/fromDate")
    public ResponseEntity<Date> apiStaffbasiccontrollerFromdate() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffCategory")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffcategory() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffBasicController/date")
    public ResponseEntity<Date> apiStaffbasiccontrollerDate() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffPaysheetComponentIndividual")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffpaysheetcomponentindividual() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffPaysheetComponentIndividual();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffGrade")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffgrade() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffGrade();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffBasicController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffBasicController/navigateToHrStaffAdmin")
    public ResponseEntity<Void> apiStaffbasiccontrollerNavigatetohrstaffadmin() {
        StaffBasicController bean = staffBasicControllerProvider.getObject();
        bean.navigateToHrStaffAdmin();
        return ResponseEntity.noContent().build();
    }
}
