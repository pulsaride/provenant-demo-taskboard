package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyReturnWithoutTrasingReportController;
import com.divudi.domain.core.data.ReportViewType;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyReturnWithoutTrasingReportControllerEndpoints {

    private final ObjectProvider<PharmacyReturnWithoutTrasingReportController> pharmacyReturnWithoutTrasingReportControllerProvider;

    public RhPharmacyReturnWithoutTrasingReportControllerEndpoints(ObjectProvider<PharmacyReturnWithoutTrasingReportController> pharmacyReturnWithoutTrasingReportControllerProvider) {
        this.pharmacyReturnWithoutTrasingReportControllerProvider = pharmacyReturnWithoutTrasingReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnWithoutTrasingReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyReturnWithoutTrasingReportController/totalRecordCount")
    public ResponseEntity<Integer> apiPharmacyreturnwithouttrasingreportcontrollerTotalrecordcount() {
        PharmacyReturnWithoutTrasingReportController bean = pharmacyReturnWithoutTrasingReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRecordCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnWithoutTrasingReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnWithoutTrasingReportController/fromDate")
    public ResponseEntity<Date> apiPharmacyreturnwithouttrasingreportcontrollerFromdate() {
        PharmacyReturnWithoutTrasingReportController bean = pharmacyReturnWithoutTrasingReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnWithoutTrasingReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnWithoutTrasingReportController/toDate")
    public ResponseEntity<Date> apiPharmacyreturnwithouttrasingreportcontrollerTodate() {
        PharmacyReturnWithoutTrasingReportController bean = pharmacyReturnWithoutTrasingReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnWithoutTrasingReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnWithoutTrasingReportController/reportViewType")
    public ResponseEntity<ReportViewType> apiPharmacyreturnwithouttrasingreportcontrollerReportviewtype() {
        PharmacyReturnWithoutTrasingReportController bean = pharmacyReturnWithoutTrasingReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportViewType());
    }
}
