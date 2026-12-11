package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.ReportMemberShip;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhReportMemberShipEndpoints {

    private final ObjectProvider<ReportMemberShip> reportMemberShipProvider;

    public RhReportMemberShipEndpoints(ObjectProvider<ReportMemberShip> reportMemberShipProvider) {
        this.reportMemberShipProvider = reportMemberShipProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.ReportMemberShip (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/reportMemberShip/createMemberShipCreditInstitution")
    public ResponseEntity<Void> apiReportmembershipCreatemembershipcreditinstitution() {
        ReportMemberShip bean = reportMemberShipProvider.getObject();
        bean.createMemberShipCreditInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.ReportMemberShip (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/reportMemberShip/createCreditInstitutionInwardPriceAdjustments")
    public ResponseEntity<Void> apiReportmembershipCreatecreditinstitutioninwardpriceadjustments() {
        ReportMemberShip bean = reportMemberShipProvider.getObject();
        bean.createCreditInstitutionInwardPriceAdjustments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.ReportMemberShip (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/reportMemberShip/createMemberShipInwardPriceAdjustments")
    public ResponseEntity<Void> apiReportmembershipCreatemembershipinwardpriceadjustments() {
        ReportMemberShip bean = reportMemberShipProvider.getObject();
        bean.createMemberShipInwardPriceAdjustments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.ReportMemberShip (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/reportMemberShip/createOpdPriceAdjustments")
    public ResponseEntity<Void> apiReportmembershipCreateopdpriceadjustments() {
        ReportMemberShip bean = reportMemberShipProvider.getObject();
        bean.createOpdPriceAdjustments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.ReportMemberShip (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/reportMemberShip/createPaymentMethodInwardPriceAdjustments")
    public ResponseEntity<Void> apiReportmembershipCreatepaymentmethodinwardpriceadjustments() {
        ReportMemberShip bean = reportMemberShipProvider.getObject();
        bean.createPaymentMethodInwardPriceAdjustments();
        return ResponseEntity.noContent().build();
    }
}
