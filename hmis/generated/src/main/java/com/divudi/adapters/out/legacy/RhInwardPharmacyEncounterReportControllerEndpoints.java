package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardPharmacyEncounterReportController;
import com.divudi.core.data.dto.BillListReportDTO;
import com.divudi.domain.core.data.dto.InpatientPharmacyDepartmentSummaryDTO;
import com.divudi.domain.core.data.dto.InpatientPharmacyItemSummaryDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardPharmacyEncounterReportControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InwardPharmacyEncounterReportController> inwardPharmacyEncounterReportControllerProvider;

    public RhInwardPharmacyEncounterReportControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InwardPharmacyEncounterReportController> inwardPharmacyEncounterReportControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.inwardPharmacyEncounterReportControllerProvider = inwardPharmacyEncounterReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounter")
    public ResponseEntity<List<InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView>> apiInwardpharmacyencounterreportcontrollerReturnbillstopatientencounter() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getReturnBillsToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView(Long billId, String billNumber, Boolean cancelled, String createdAt, String createdUserName, BigDecimal netTotal, String referenceBillNumber) {}

    private static InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView toInwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView(BillListReportDTO source) {
        return source == null ? null : new InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView(source.getBillId(), source.getBillNumber(), source.getCancelled(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatedUserName(), source.getNetTotal(), source.getReferenceBillNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummaryMargin")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummarymargin() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueItemSummaryMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/unacceptedIssueBillsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerUnacceptedissuebillstopatientencounternettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUnacceptedIssueBillsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryMargin")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummarymargin() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueDepartmentSummaryMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounter")
    public ResponseEntity<List<InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView>> apiInwardpharmacyencounterreportcontrollerDirectissuebillstopatientencounter() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getDirectIssueBillsToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView(Long billId, String billNumber, String billTypeAtomic, Boolean cancelled, String createdAt, String createdUserName, BigDecimal discount, BigDecimal netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, BigDecimal serviceCharge, BigDecimal total) {}

    private static InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView toInwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView(BillListReportDTO source) {
        return source == null ? null : new InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView(source.getBillId(), source.getBillNumber(), source.getBillTypeAtomic(), source.getCancelled(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatedUserName(), source.getDiscount(), source.getNetTotal(), null, source.getServiceCharge(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyDirectIssuesList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoinpatientpharmacydirectissueslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToInpatientPharmacyDirectIssuesList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryQtyTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummaryqtytotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueDepartmentSummaryQtyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummaryDiscount")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummarydiscount() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueItemSummaryDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummary")
    public ResponseEntity<List<InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView>> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummary() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        List<InpatientPharmacyItemSummaryDTO> legacyItems = bean.getDirectIssueItemSummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardPharmacyEncounterReportControllerDirectIssueItemSummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView(double discount, String itemCode, String itemName, double margin, double netTotal, double qty, double total) {}

    private static InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView toInwardPharmacyEncounterReportControllerDirectIssueItemSummaryView(InpatientPharmacyItemSummaryDTO source) {
        return source == null ? null : new InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView(source.getDiscount(), source.getItemCode(), source.getItemName(), source.getMargin(), source.getNetTotal(), source.getQty(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyReturnsList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoinpatientpharmacyreturnslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToInpatientPharmacyReturnsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummaryTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummarytotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueItemSummaryTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToWardNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerPharmacyrequestbillstowardnettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyRequestBillsToWardNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/wardPharmacyRequestFromDate")
    public ResponseEntity<Date> apiInwardpharmacyencounterreportcontrollerWardpharmacyrequestfromdate() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardPharmacyRequestFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/filterWardPharmacyRequests")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerFilterwardpharmacyrequests(@RequestBody InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest body) {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedWardPharmacyRequestDepartmentFilter = DepartmentEntityConverter.asObject(body.wardPharmacyRequestDepartmentFilter(), departmentControllerBean);
        java.util.Date dateValueWardPharmacyRequestFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueWardPharmacyRequestFromDate = LegacyCalendarDates.parsePattern(body.wardPharmacyRequestFromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueWardPharmacyRequestFromDate, null, null);
        java.util.Date dateValueWardPharmacyRequestToDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueWardPharmacyRequestToDate = LegacyCalendarDates.parsePattern(body.wardPharmacyRequestToDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueWardPharmacyRequestToDate, null, null);
        {
            var allowedOptions = departmentControllerBean.getItems();
            if (convertedWardPharmacyRequestDepartmentFilter != null && (allowedOptions == null || !allowedOptions.contains(convertedWardPharmacyRequestDepartmentFilter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setWardPharmacyRequestDepartmentFilter(convertedWardPharmacyRequestDepartmentFilter);
        bean.setWardPharmacyRequestFromDate(dateValueWardPharmacyRequestFromDate);
        bean.setWardPharmacyRequestPatientFilter(body.wardPharmacyRequestPatientFilter());
        bean.setWardPharmacyRequestStatusFilter(body.wardPharmacyRequestStatusFilter());
        bean.setWardPharmacyRequestToDate(dateValueWardPharmacyRequestToDate);
        bean.filterWardPharmacyRequests();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest(String wardPharmacyRequestDepartmentFilter, String wardPharmacyRequestFromDate, String wardPharmacyRequestPatientFilter, String wardPharmacyRequestStatusFilter, String wardPharmacyRequestToDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/wardPharmacyRequestToDate")
    public ResponseEntity<Date> apiInwardpharmacyencounterreportcontrollerWardpharmacyrequesttodate() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardPharmacyRequestToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterMargin")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuebillstopatientencountermargin() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueBillsToPatientEncounterMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerReturnbillstopatientencounternettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnBillsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuebillstopatientencounternettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueBillsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummary")
    public ResponseEntity<List<InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView>> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummary() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        List<InpatientPharmacyDepartmentSummaryDTO> legacyItems = bean.getDirectIssueDepartmentSummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView(String departmentName, double discount, double margin, double netTotal, double qty, double total) {}

    private static InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView toInwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView(InpatientPharmacyDepartmentSummaryDTO source) {
        return source == null ? null : new InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView(source.getDepartmentName(), source.getDiscount(), source.getMargin(), source.getNetTotal(), source.getQty(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuebillstopatientencountertotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueBillsToPatientEncounterTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyUnacceptedIssuesList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoinpatientpharmacyunacceptedissueslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToInpatientPharmacyUnacceptedIssuesList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterDiscount")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuebillstopatientencounterdiscount() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueBillsToPatientEncounterDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToAdmissionProfile")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoadmissionprofile() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToWardPharmacyRequestsList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetowardpharmacyrequestslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToWardPharmacyRequestsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestDraftsList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoinpatientpharmacyrequestdraftslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToInpatientPharmacyRequestDraftsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/wardPharmacyRequestPatientFilter")
    public ResponseEntity<String> apiInwardpharmacyencounterreportcontrollerWardpharmacyrequestpatientfilter() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardPharmacyRequestPatientFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/pharmacyRequestDraftBillsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerPharmacyrequestdraftbillstopatientencounternettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyRequestDraftBillsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/wardPharmacyRequestStatusFilter")
    public ResponseEntity<String> apiInwardpharmacyencounterreportcontrollerWardpharmacyrequeststatusfilter() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardPharmacyRequestStatusFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestsList")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetoinpatientpharmacyrequestslist() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        bean.navigateToInpatientPharmacyRequestsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryDiscount")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummarydiscount() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueDepartmentSummaryDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummaryNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummarynettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueItemSummaryNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummarytotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueDepartmentSummaryTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissuedepartmentsummarynettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueDepartmentSummaryNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/directIssueItemSummaryQtyTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerDirectissueitemsummaryqtytotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueItemSummaryQtyTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardpharmacyencounterreportcontrollerPharmacyrequestbillstopatientencounternettotal() {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyRequestBillsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPharmacyEncounterReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPharmacyEncounterReportController/navigateToNursingDashboard")
    public ResponseEntity<Void> apiInwardpharmacyencounterreportcontrollerNavigatetonursingdashboard(@RequestBody InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest body) {
        InwardPharmacyEncounterReportController bean = inwardPharmacyEncounterReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedWardPharmacyRequestDepartmentFilter = DepartmentEntityConverter.asObject(body.wardPharmacyRequestDepartmentFilter(), departmentControllerBean);
        java.util.Date dateValueWardPharmacyRequestFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueWardPharmacyRequestFromDate = LegacyCalendarDates.parsePattern(body.wardPharmacyRequestFromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueWardPharmacyRequestFromDate, null, null);
        java.util.Date dateValueWardPharmacyRequestToDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueWardPharmacyRequestToDate = LegacyCalendarDates.parsePattern(body.wardPharmacyRequestToDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueWardPharmacyRequestToDate, null, null);
        {
            var allowedOptions = departmentControllerBean.getItems();
            if (convertedWardPharmacyRequestDepartmentFilter != null && (allowedOptions == null || !allowedOptions.contains(convertedWardPharmacyRequestDepartmentFilter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setWardPharmacyRequestDepartmentFilter(convertedWardPharmacyRequestDepartmentFilter);
        bean.setWardPharmacyRequestFromDate(dateValueWardPharmacyRequestFromDate);
        bean.setWardPharmacyRequestPatientFilter(body.wardPharmacyRequestPatientFilter());
        bean.setWardPharmacyRequestStatusFilter(body.wardPharmacyRequestStatusFilter());
        bean.setWardPharmacyRequestToDate(dateValueWardPharmacyRequestToDate);
        bean.navigateToNursingDashboard();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest(String wardPharmacyRequestDepartmentFilter, String wardPharmacyRequestFromDate, String wardPharmacyRequestPatientFilter, String wardPharmacyRequestStatusFilter, String wardPharmacyRequestToDate) {}
}
