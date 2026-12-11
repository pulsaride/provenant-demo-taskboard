package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.OpdMemberShipDiscountController;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdMemberShipDiscountControllerEndpoints {

    private final ObjectProvider<OpdMemberShipDiscountController> opdMemberShipDiscountControllerProvider;

    public RhOpdMemberShipDiscountControllerEndpoints(ObjectProvider<OpdMemberShipDiscountController> opdMemberShipDiscountControllerProvider) {
        this.opdMemberShipDiscountControllerProvider = opdMemberShipDiscountControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdMemberShipDiscountController/margin")
    public ResponseEntity<Double> apiOpdmembershipdiscountcontrollerMargin() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdMemberShipDiscountController/toManageDiscountMatrixForChannellingByDepartment")
    public ResponseEntity<Void> apiOpdmembershipdiscountcontrollerTomanagediscountmatrixforchannellingbydepartment() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        bean.toManageDiscountMatrixForChannellingByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdMemberShipDiscountController/toManageDiscountMatrixForPharmacyByDepartmentAndCategory")
    public ResponseEntity<Void> apiOpdmembershipdiscountcontrollerTomanagediscountmatrixforpharmacybydepartmentandcategory() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        bean.toManageDiscountMatrixForPharmacyByDepartmentAndCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdMemberShipDiscountController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpdmembershipdiscountcontrollerPaymentmethod() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdMemberShipDiscountController/recreateModel")
    public ResponseEntity<Void> apiOpdmembershipdiscountcontrollerRecreatemodel() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        bean.recreateModel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.OpdMemberShipDiscountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdMemberShipDiscountController/toManageDiscountMatrixForOpdByDepartment")
    public ResponseEntity<Void> apiOpdmembershipdiscountcontrollerTomanagediscountmatrixforopdbydepartment() {
        OpdMemberShipDiscountController bean = opdMemberShipDiscountControllerProvider.getObject();
        bean.toManageDiscountMatrixForOpdByDepartment();
        return ResponseEntity.noContent().build();
    }
}
