package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DataAdministrationController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDataAdministrationControllerEndpoints {

    private final ObjectProvider<DataAdministrationController> dataAdministrationControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhDataAdministrationControllerEndpoints(ObjectProvider<DataAdministrationController> dataAdministrationControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.dataAdministrationControllerProvider = dataAdministrationControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/detectWholeSaleBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerDetectwholesalebills(@RequestBody DataAdministrationControllerDetectWholeSaleBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.detectWholeSaleBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerDetectWholeSaleBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/createdSql")
    public ResponseEntity<String> apiDataadministrationcontrollerCreatedsql() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCreatedSql());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/name")
    public ResponseEntity<String> apiDataadministrationcontrollerName() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/retireAllBillRelatedData")
    public ResponseEntity<Void> apiDataadministrationcontrollerRetireallbillrelateddata(@RequestBody DataAdministrationControllerRetireAllBillRelatedDataRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.retireAllBillRelatedData();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRetireAllBillRelatedDataRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/removeUnsedPharmaceuticalCategories")
    public ResponseEntity<Void> apiDataadministrationcontrollerRemoveunsedpharmaceuticalcategories(@RequestBody DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.removeUnsedPharmaceuticalCategories();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/executionFeedback")
    public ResponseEntity<String> apiDataadministrationcontrollerExecutionfeedback() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExecutionFeedback());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/migrateTransferBillItemFinanceDetails")
    public ResponseEntity<Void> apiDataadministrationcontrollerMigratetransferbillitemfinancedetails(@RequestBody DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.migrateTransferBillItemFinanceDetails();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/previewBackfillBfdForRetailRateAdjustmentBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerPreviewbackfillbfdforretailrateadjustmentbills(@RequestBody DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.previewBackfillBfdForRetailRateAdjustmentBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/runOnAuditDatabase")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerRunonauditdatabase() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRunOnAuditDatabase());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctPharmacyDisbursementSigns")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectpharmacydisbursementsigns(@RequestBody DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctPharmacyDisbursementSigns();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/suggestedSql")
    public ResponseEntity<String> apiDataadministrationcontrollerSuggestedsql() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSuggestedSql());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/mainDatabaseErrors")
    public ResponseEntity<String> apiDataadministrationcontrollerMaindatabaseerrors() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMainDatabaseErrors());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/item")
    public ResponseEntity<String> apiDataadministrationcontrollerItem() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getItem());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/editableVatableItem")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerEditablevatableitem() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isEditableVatableItem());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/navigateToDownloadLogFiles")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetodownloadlogfiles() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.navigateToDownloadLogFiles();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/createAllSessionAsVatable")
    public ResponseEntity<Void> apiDataadministrationcontrollerCreateallsessionasvatable() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.createAllSessionAsVatable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/fromDate")
    public ResponseEntity<Date> apiDataadministrationcontrollerFromdate() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/itemChangeListener")
    public ResponseEntity<Void> apiDataadministrationcontrollerItemchangelistener(@RequestBody String body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.setItem(body);
        bean.itemChangeListener();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/convertNameToCode")
    public ResponseEntity<Void> apiDataadministrationcontrollerConvertnametocode(@RequestBody DataAdministrationControllerConvertNameToCodeRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.setCode(body.code());
        bean.setName(body.name());
        bean.convertNameToCode();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerConvertNameToCodeRequest(String code, String name) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/addInstitutionToInvestigationsWithoutInstitution")
    public ResponseEntity<Void> apiDataadministrationcontrollerAddinstitutiontoinvestigationswithoutinstitution(@RequestBody DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.addInstitutionToInvestigationsWithoutInstitution();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/backfillBfdForStockAdjustmentBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerBackfillbfdforstockadjustmentbills(@RequestBody DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.backfillBfdForStockAdjustmentBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/retireAllMembershipData")
    public ResponseEntity<Void> apiDataadministrationcontrollerRetireallmembershipdata(@RequestBody DataAdministrationControllerRetireAllMembershipDataRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.retireAllMembershipData();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRetireAllMembershipDataRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/bool2")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerBool2() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBool2());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctDirectIssueInwardMedicineCancellationStockValues")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectdirectissueinwardmedicinecancellationstockvalues(@RequestBody DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctDirectIssueInwardMedicineCancellationStockValues();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/code")
    public ResponseEntity<String> apiDataadministrationcontrollerCode() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/refresh")
    public ResponseEntity<Void> apiDataadministrationcontrollerRefresh(@RequestBody DataAdministrationControllerRefreshRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.refresh();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRefreshRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctPharmacyDisbursementSignsNative")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectpharmacydisbursementsignsnative(@RequestBody DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctPharmacyDisbursementSignsNative();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/previewBackfillBfdForStockAdjustmentBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerPreviewbackfillbfdforstockadjustmentbills(@RequestBody DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.previewBackfillBfdForStockAdjustmentBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/assignPharmacyDepartmentTypeToPharmaceuticalItems")
    public ResponseEntity<Void> apiDataadministrationcontrollerAssignpharmacydepartmenttypetopharmaceuticalitems(@RequestBody DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.assignPharmacyDepartmentTypeToPharmaceuticalItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/restBillNumber")
    public ResponseEntity<Void> apiDataadministrationcontrollerRestbillnumber(@RequestBody DataAdministrationControllerRestBillNumberRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.restBillNumber();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRestBillNumberRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/navigateToAdminDataAdministration")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetoadmindataadministration() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.navigateToAdminDataAdministration();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/createAllBillTypesFirstAndLastBill")
    public ResponseEntity<Void> apiDataadministrationcontrollerCreateallbilltypesfirstandlastbill() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.createAllBillTypesFirstAndLastBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/updateHistoricalStockData")
    public ResponseEntity<Void> apiDataadministrationcontrollerUpdatehistoricalstockdata(@RequestBody DataAdministrationControllerUpdateHistoricalStockDataRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.updateHistoricalStockData();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerUpdateHistoricalStockDataRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/causeError")
    public ResponseEntity<Void> apiDataadministrationcontrollerCauseerror() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.causeError();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/createInwardServiceBillWithPaymentmethord")
    public ResponseEntity<Void> apiDataadministrationcontrollerCreateinwardservicebillwithpaymentmethord() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.createInwardServiceBillWithPaymentmethord();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/previewPharmacyDisbursementSignsCorrection")
    public ResponseEntity<Void> apiDataadministrationcontrollerPreviewpharmacydisbursementsignscorrection(@RequestBody DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.previewPharmacyDisbursementSignsCorrection();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/mainDatabaseExecutionFeedback")
    public ResponseEntity<String> apiDataadministrationcontrollerMaindatabaseexecutionfeedback() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMainDatabaseExecutionFeedback());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/removeAllBillsAndBillItems")
    public ResponseEntity<Void> apiDataadministrationcontrollerRemoveallbillsandbillitems(@RequestBody DataAdministrationControllerRemoveAllBillsAndBillItemsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.removeAllBillsAndBillItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRemoveAllBillsAndBillItemsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/addCompletedStateToBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerAddcompletedstatetobills(@RequestBody DataAdministrationControllerAddCompletedStateToBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.addCompletedStateToBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerAddCompletedStateToBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctHistoricalOpdBillingFees")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrecthistoricalopdbillingfees(@RequestBody DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctHistoricalOpdBillingFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/bool1")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerBool1() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBool1());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctCustomDateRangeBillingFees")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectcustomdaterangebillingfees(@RequestBody DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctCustomDateRangeBillingFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/addBillFeesToProfessionalCancelBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerAddbillfeestoprofessionalcancelbills(@RequestBody DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.addBillFeesToProfessionalCancelBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/departmentType")
    public ResponseEntity<DepartmentType> apiDataadministrationcontrollerDepartmenttype() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/navigateToReportExecutionLogs")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetoreportexecutionlogs() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.navigateToReportExecutionLogs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/updateInwardServiceBillWithPaymentmethord")
    public ResponseEntity<Void> apiDataadministrationcontrollerUpdateinwardservicebillwithpaymentmethord() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.updateInwardServiceBillWithPaymentmethord();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/clearAllJpaCaches")
    public ResponseEntity<Void> apiDataadministrationcontrollerClearalljpacaches(@RequestBody DataAdministrationControllerClearAllJpaCachesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.clearAllJpaCaches();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerClearAllJpaCachesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/backfillBfdForPreToSettleAtCashierBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerBackfillbfdforpretosettleatcashierbills(@RequestBody DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.backfillBfdForPreToSettleAtCashierBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/retireAllPharmacyRelatedData")
    public ResponseEntity<Void> apiDataadministrationcontrollerRetireallpharmacyrelateddata(@RequestBody DataAdministrationControllerRetireAllPharmacyRelatedDataRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.retireAllPharmacyRelatedData();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRetireAllPharmacyRelatedDataRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/val4")
    public ResponseEntity<Double> apiDataadministrationcontrollerVal4() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVal4());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/executeHistoricalOpdBillingFeesCorrection")
    public ResponseEntity<Void> apiDataadministrationcontrollerExecutehistoricalopdbillingfeescorrection(@RequestBody DataAdministrationControllerExecuteHistoricalOpdBillingFeesCorrectionRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.executeHistoricalOpdBillingFeesCorrection();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerExecuteHistoricalOpdBillingFeesCorrectionRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/createAllSessionAsChannel")
    public ResponseEntity<Void> apiDataadministrationcontrollerCreateallsessionaschannel() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.createAllSessionAsChannel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/markStaleHandoverCreateBillsAsCompleted")
    public ResponseEntity<Void> apiDataadministrationcontrollerMarkstalehandovercreatebillsascompleted(@RequestBody DataAdministrationControllerMarkStaleHandoverCreateBillsAsCompletedRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.markStaleHandoverCreateBillsAsCompleted();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerMarkStaleHandoverCreateBillsAsCompletedRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/addWholesalePrices")
    public ResponseEntity<Void> apiDataadministrationcontrollerAddwholesaleprices(@RequestBody DataAdministrationControllerAddWholesalePricesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.addWholesalePrices();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerAddWholesalePricesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/bool4")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerBool4() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBool4());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/executeCustomDateRangeBillingFeesCorrection")
    public ResponseEntity<Void> apiDataadministrationcontrollerExecutecustomdaterangebillingfeescorrection(@RequestBody DataAdministrationControllerExecuteCustomDateRangeBillingFeesCorrectionRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.executeCustomDateRangeBillingFeesCorrection();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerExecuteCustomDateRangeBillingFeesCorrectionRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/navigateToListOpdBillsAndBillItemsFields")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetolistopdbillsandbillitemsfields(@RequestBody DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.navigateToListOpdBillsAndBillItemsFields();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/navigateToListMissingBillDeptNumber")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetolistmissingbilldeptnumber(@RequestBody DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.navigateToListMissingBillDeptNumber();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/auditDatabaseErrors")
    public ResponseEntity<String> apiDataadministrationcontrollerAuditdatabaseerrors() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAuditDatabaseErrors());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctReturnWithoutTracingBillFinanceDetails")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectreturnwithouttracingbillfinancedetails(@RequestBody DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctReturnWithoutTracingBillFinanceDetails();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/backfillBfdForRetailRateAdjustmentBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerBackfillbfdforretailrateadjustmentbills(@RequestBody DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.backfillBfdForRetailRateAdjustmentBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/navigateToNameToCode")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetonametocode() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.navigateToNameToCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/staleEncounterDays")
    public ResponseEntity<Integer> apiDataadministrationcontrollerStaleencounterdays() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaleEncounterDays());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/dischargeStaleEncounters")
    public ResponseEntity<Void> apiDataadministrationcontrollerDischargestaleencounters(@RequestBody DataAdministrationControllerDischargeStaleEncountersRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.dischargeStaleEncounters();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerDischargeStaleEncountersRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/wikiFetchedDdlInfo")
    public ResponseEntity<String> apiDataadministrationcontrollerWikifetchedddlinfo() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWikiFetchedDdlInfo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/runSqlToCreateFields")
    public ResponseEntity<Void> apiDataadministrationcontrollerRunsqltocreatefields(@RequestBody DataAdministrationControllerRunSqlToCreateFieldsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.setErrors(body.errors());
        bean.setSuggestedSql(body.suggestedSql());
        bean.runSqlToCreateFields();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerRunSqlToCreateFieldsRequest(String errors, String suggestedSql) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/searchKeyword")
    public ResponseEntity<DataAdministrationControllerSearchKeywordView> apiDataadministrationcontrollerSearchkeyword() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(toDataAdministrationControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DataAdministrationControllerSearchKeywordView(String billNo, String itemName) {}

    private static DataAdministrationControllerSearchKeywordView toDataAdministrationControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new DataAdministrationControllerSearchKeywordView(source.getBillNo(), source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/vatableItem")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerVatableitem() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isVatableItem());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctInpatientDirectIssueBillFinanceDetails")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectinpatientdirectissuebillfinancedetails(@RequestBody DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctInpatientDirectIssueBillFinanceDetails();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctBillFinanceDetailsSigns")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectbillfinancedetailssigns(@RequestBody DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctBillFinanceDetailsSigns();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/navigateToCheckMissingFields")
    public ResponseEntity<Void> apiDataadministrationcontrollerNavigatetocheckmissingfields() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        bean.navigateToCheckMissingFields();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/vatPrecentage")
    public ResponseEntity<Double> apiDataadministrationcontrollerVatprecentage() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVatPrecentage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/val3")
    public ResponseEntity<Double> apiDataadministrationcontrollerVal3() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVal3());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/runOnMainDatabase")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerRunonmaindatabase() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRunOnMainDatabase());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/selectedWikiTableName")
    public ResponseEntity<String> apiDataadministrationcontrollerSelectedwikitablename() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedWikiTableName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/auditDatabaseExecutionFeedback")
    public ResponseEntity<String> apiDataadministrationcontrollerAuditdatabaseexecutionfeedback() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAuditDatabaseExecutionFeedback());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctOpdAndPharmacyRetailSaleBillFinanceDetails")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectopdandpharmacyretailsalebillfinancedetails(@RequestBody DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctOpdAndPharmacyRetailSaleBillFinanceDetails();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/bool3")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerBool3() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBool3());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/dischargeOldDuplicateEncounters")
    public ResponseEntity<Void> apiDataadministrationcontrollerDischargeoldduplicateencounters(@RequestBody DataAdministrationControllerDischargeOldDuplicateEncountersRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.dischargeOldDuplicateEncounters();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerDischargeOldDuplicateEncountersRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/vatableStatus")
    public ResponseEntity<Boolean> apiDataadministrationcontrollerVatablestatus() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isVatableStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/migrateInwardCreditCompanyBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerMigrateinwardcreditcompanybills(@RequestBody DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.migrateInwardCreditCompanyBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataAdministrationController/allCreateStetements")
    public ResponseEntity<String> apiDataadministrationcontrollerAllcreatestetements() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllCreateStetements());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/toDate")
    public ResponseEntity<Date> apiDataadministrationcontrollerTodate() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataAdministrationController/makeRateFromPurchaseRateToSaleInTransferBills")
    public ResponseEntity<Void> apiDataadministrationcontrollerMakeratefrompurchaseratetosaleintransferbills(@RequestBody DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g12()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g12()) {
            var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setFromDate(dateValueFromDate); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setStaleEncounterDays(body.staleEncounterDays()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setToDate(dateValueToDate); }
        bean.makeRateFromPurchaseRateToSaleInTransferBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/correctCancellationAndRefundPaymentValues")
    public ResponseEntity<Void> apiDataadministrationcontrollerCorrectcancellationandrefundpaymentvalues(@RequestBody DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setStaleEncounterDays(body.staleEncounterDays());
        bean.setToDate(dateValueToDate);
        bean.correctCancellationAndRefundPaymentValues();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest(String fromDate, int staleEncounterDays, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/errors")
    public ResponseEntity<String> apiDataadministrationcontrollerErrors() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrors());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/val1")
    public ResponseEntity<Double> apiDataadministrationcontrollerVal1() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVal1());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/departmentTypeList")
    public ResponseEntity<List<Map<String, String>>> apiDataadministrationcontrollerDepartmenttypelist() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        var optionSource = bean.getDepartmentTypeList();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dataAdministrationController/val2")
    public ResponseEntity<Double> apiDataadministrationcontrollerVal2() {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVal2());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DataAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dataAdministrationController/fillDepartmentss")
    public ResponseEntity<Void> apiDataadministrationcontrollerFilldepartmentss(@RequestBody DepartmentType body) {
        DataAdministrationController bean = dataAdministrationControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        {
            var allowedOptions = departmentControllerBean.getDepartmentType();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartmentType(body);
        bean.fillDepartmentss();
        return ResponseEntity.noContent().build();
    }
}
