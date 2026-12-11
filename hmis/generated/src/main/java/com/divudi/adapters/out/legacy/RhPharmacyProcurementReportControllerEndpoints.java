package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyProcurementReportController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.light.common.BillLight;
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
public class RhPharmacyProcurementReportControllerEndpoints {

    private final ObjectProvider<PharmacyProcurementReportController> pharmacyProcurementReportControllerProvider;

    public RhPharmacyProcurementReportControllerEndpoints(ObjectProvider<PharmacyProcurementReportController> pharmacyProcurementReportControllerProvider) {
        this.pharmacyProcurementReportControllerProvider = pharmacyProcurementReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyProcurementReportController/navigateToViewDonationBill")
    public ResponseEntity<Void> apiPharmacyprocurementreportcontrollerNavigatetoviewdonationbill() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        bean.navigateToViewDonationBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/departmentTypes")
    public ResponseEntity<DepartmentType[]> apiPharmacyprocurementreportcontrollerDepartmenttypes() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/freeItemReportType")
    public ResponseEntity<String> apiPharmacyprocurementreportcontrollerFreeitemreporttype() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/toDate")
    public ResponseEntity<Date> apiPharmacyprocurementreportcontrollerTodate() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/fromDate")
    public ResponseEntity<Date> apiPharmacyprocurementreportcontrollerFromdate() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyProcurementReportController/navigateToDonationBillList")
    public ResponseEntity<Void> apiPharmacyprocurementreportcontrollerNavigatetodonationbilllist() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        bean.navigateToDonationBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyProcurementReportController/navigateToFreeItemsReceivedReport")
    public ResponseEntity<Void> apiPharmacyprocurementreportcontrollerNavigatetofreeitemsreceivedreport() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        bean.navigateToFreeItemsReceivedReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemBillCount")
    public ResponseEntity<Long> apiPharmacyprocurementreportcontrollerFreeitembillcount() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemBillCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalPaidQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalpaidqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalPaidQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalFreeQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalfreeqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalFreeQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemLineCount")
    public ResponseEntity<Long> apiPharmacyprocurementreportcontrollerFreeitemlinecount() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemLineCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalReceivedFreeQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalreceivedfreeqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalReceivedFreeQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalReceivedPaidQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalreceivedpaidqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalReceivedPaidQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyProcurementReportController/navigateToPurchaseItemList")
    public ResponseEntity<Void> apiPharmacyprocurementreportcontrollerNavigatetopurchaseitemlist() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        bean.navigateToPurchaseItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalReturnedPaidQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalreturnedpaidqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalReturnedPaidQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/donationBills")
    public ResponseEntity<List<PharmacyProcurementReportControllerDonationBillsView>> apiPharmacyprocurementreportcontrollerDonationbills() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        List<BillLight> legacyItems = bean.getDonationBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyProcurementReportControllerDonationBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyProcurementReportControllerDonationBillsView(String billDate, String billNo, String departmentName, String institutionName, Double netValue, String patientName, String userName) {}

    private static PharmacyProcurementReportControllerDonationBillsView toPharmacyProcurementReportControllerDonationBillsView(BillLight source) {
        return source == null ? null : new PharmacyProcurementReportControllerDonationBillsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillNo(), source.getDepartmentName(), source.getInstitutionName(), source.getNetValue(), source.getPatientName(), source.getUserName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyProcurementReportController/navigateToDonationBillListPrint")
    public ResponseEntity<Void> apiPharmacyprocurementreportcontrollerNavigatetodonationbilllistprint() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        bean.navigateToDonationBillListPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalReturnedFreeQty")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalreturnedfreeqty() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalReturnedFreeQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyProcurementReportController/availableDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiPharmacyprocurementreportcontrollerAvailabledepartmenttypes() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAvailableDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyProcurementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyProcurementReportController/freeItemTotalFreeValue")
    public ResponseEntity<Double> apiPharmacyprocurementreportcontrollerFreeitemtotalfreevalue() {
        PharmacyProcurementReportController bean = pharmacyProcurementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFreeItemTotalFreeValue());
    }
}
