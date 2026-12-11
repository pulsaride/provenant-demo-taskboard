package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtSummeryController;
import com.divudi.domain.bean.inward.RoomGanttBar;
import com.divudi.core.entity.Bill;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBhtSummeryControllerEndpoints {

    private final ObjectProvider<BhtSummeryController> bhtSummeryControllerProvider;

    public RhBhtSummeryControllerEndpoints(ObjectProvider<BhtSummeryController> bhtSummeryControllerProvider) {
        this.bhtSummeryControllerProvider = bhtSummeryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillFromPatientProfile")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillfrompatientprofile() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/discount")
    public ResponseEntity<Double> apiBhtsummerycontrollerDiscount() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillRefresh")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillrefresh() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillRefresh();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/duration")
    public ResponseEntity<String> apiBhtsummerycontrollerDuration() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDuration());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBill")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbill() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/custom2ShowGuardian")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerCustom2showguardian() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCustom2ShowGuardian());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/itemDiscountTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerItemdiscounttotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getItemDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/showBundledCustom1Format")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerShowbundledcustom1format() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowBundledCustom1Format());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/showCustomBill2Format")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerShowcustombill2format() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCustomBill2Format());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillEstimate")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillestimate() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillEstimate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/custom2ShowCorporateSponsor")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerCustom2showcorporatesponsor() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCustom2ShowCorporateSponsor());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillRefreshFromDeposit")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillrefreshfromdeposit() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillRefreshFromDeposit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/discountComment")
    public ResponseEntity<String> apiBhtsummerycontrollerDiscountcomment() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/custom2ShowAddress")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerCustom2showaddress() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCustom2ShowAddress());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/custom2ShowNic")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerCustom2shownic() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCustom2ShowNic());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/billLevelDiscount")
    public ResponseEntity<Double> apiBhtsummerycontrollerBillleveldiscount() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillLevelDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/date")
    public ResponseEntity<Date> apiBhtsummerycontrollerDate() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.redirectIfEncounterIsBabyAdmission();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/chargeTypeDiscountTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerChargetypediscounttotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChargeTypeDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillRefreshFromPostFinalPayment")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillrefreshfrompostfinalpayment() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillRefreshFromPostFinalPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/paidByPatient")
    public ResponseEntity<Double> apiBhtsummerycontrollerPaidbypatient() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/paidByCompany")
    public ResponseEntity<Double> apiBhtsummerycontrollerPaidbycompany() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/vatTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerVattotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVatTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/showCustomBill4Format")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerShowcustombill4format() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCustomBill4Format());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToIntrimBillRefreshFromRefund")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetointrimbillrefreshfromrefund() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToIntrimBillRefreshFromRefund();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/showOrginalBill")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerShoworginalbill() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowOrginalBill());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtSummeryController/navigateToInpatientProfile")
    public ResponseEntity<Void> apiBhtsummerycontrollerNavigatetoinpatientprofile() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.navigateToInpatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/paid")
    public ResponseEntity<Double> apiBhtsummerycontrollerPaid() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.redirectIfEncounterIsBabyAdmission();
        return ResponseEntity.ok(bean.getPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/current")
    public ResponseEntity<BhtSummeryControllerCurrentView> apiBhtsummerycontrollerCurrent() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(toBhtSummeryControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryControllerCurrentView(Long id) {}

    private static BhtSummeryControllerCurrentView toBhtSummeryControllerCurrentView(Bill source) {
        return source == null ? null : new BhtSummeryControllerCurrentView(source.getId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/grantTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerGranttotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.redirectIfEncounterIsBabyAdmission();
        return ResponseEntity.ok(bean.getGrantTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/unifiedGanttBars")
    public ResponseEntity<List<BhtSummeryControllerUnifiedGanttBarsView>> apiBhtsummerycontrollerUnifiedganttbars() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        List<RoomGanttBar> legacyItems = bean.getUnifiedGanttBars();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBhtSummeryControllerUnifiedGanttBarsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtSummeryControllerUnifiedGanttBarsView(String barColor, String offsetPct, String roomName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean wide, String widthPct) {}

    private static BhtSummeryControllerUnifiedGanttBarsView toBhtSummeryControllerUnifiedGanttBarsView(RoomGanttBar source) {
        return source == null ? null : new BhtSummeryControllerUnifiedGanttBarsView(source.getBarColor(), source.getOffsetPct(), source.getRoomName(), null, source.getWidthPct());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/grossTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerGrosstotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrossTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/adjustedTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerAdjustedtotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjustedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/custom2ShowPhone")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerCustom2showphone() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCustom2ShowPhone());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtSummeryController/marginTotal")
    public ResponseEntity<Double> apiBhtsummerycontrollerMargintotal() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMarginTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/due")
    public ResponseEntity<Double> apiBhtsummerycontrollerDue() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        bean.redirectIfEncounterIsBabyAdmission();
        return ResponseEntity.ok(bean.getDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtSummeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bhtSummeryController/showCustomBill3Format")
    public ResponseEntity<Boolean> apiBhtsummerycontrollerShowcustombill3format() {
        BhtSummeryController bean = bhtSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCustomBill3Format());
    }
}
