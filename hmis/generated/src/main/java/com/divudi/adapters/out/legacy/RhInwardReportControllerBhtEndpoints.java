package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardReportControllerBht;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.BillListReportDTO;
import com.divudi.core.data.dto.InpatientPharmacyIssueDTO;
import com.divudi.domain.core.data.dto.InpatientPharmacyNetSummaryDTO;
import com.divudi.core.data.dto.InpatientServiceIssueDTO;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.math.BigDecimal;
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
public class RhInwardReportControllerBhtEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InwardReportControllerBht> inwardReportControllerBhtProvider;
    private final ApplicationGates gates;

    public RhInwardReportControllerBhtEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InwardReportControllerBht> inwardReportControllerBhtProvider, ApplicationGates gates) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.inwardReportControllerBhtProvider = inwardReportControllerBhtProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paidbyPatientBillList")
    public ResponseEntity<List<InwardReportControllerBhtPaidbyPatientBillListView>> apiInwardreportcontrollerbhtPaidbypatientbilllist() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<Bill> legacyItems = bean.getPaidbyPatientBillList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtPaidbyPatientBillListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtPaidbyPatientBillListView(String createdAt, String deptId, double netTotal) {}

    private static InwardReportControllerBhtPaidbyPatientBillListView toInwardReportControllerBhtPaidbyPatientBillListView(Bill source) {
        return source == null ? null : new InwardReportControllerBhtPaidbyPatientBillListView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/discount")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtDiscount() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView>> apiInwardreportcontrollerbhtPharmacyissuedtostopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<InpatientPharmacyIssueDTO> legacyItems = bean.getPharmacyIssueDtosToPatientEncounter();
        boolean g549 = gates.g549();
        boolean g1417 = gates.g1417();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView(legacyItem, g549, g1417)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean billCancelled, BillTypeAtomic billTypeAtomic, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancellationOrReturn, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) Double grossValue, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double marginValue, Double netValue, Double qty, Double rate, Long referenceBillItemId) {}

    private static InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView toInwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView(InpatientPharmacyIssueDTO source, boolean g549, boolean g1417) {
        return source == null ? null : new InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView(g1417 ? (source.getBillCancelled()) : null, source.getBillTypeAtomic(), g1417 ? (source.getCancellationOrReturn()) : null, g549 ? (source.getDiscount()) : null, g549 ? (source.getGrossValue()) : null, source.getItemName(), g549 ? (source.getMarginValue()) : null, source.getNetValue(), source.getQty(), source.getRate(), source.getReferenceBillItemId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/bhtNoFilter")
    public ResponseEntity<String> apiInwardreportcontrollerbhtBhtnofilter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNoFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/showRefundCancelTests")
    public ResponseEntity<Boolean> apiInwardreportcontrollerbhtShowrefundcanceltests() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.isShowRefundCancelTests());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/professionals")
    public ResponseEntity<List<InwardReportControllerBhtProfessionalsView>> apiInwardreportcontrollerbhtProfessionals() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<String1Value2> legacyItems = bean.getProfessionals();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtProfessionalsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtProfessionalsView(String string, double value1) {}

    private static InwardReportControllerBhtProfessionalsView toInwardReportControllerBhtProfessionalsView(String1Value2 source) {
        return source == null ? null : new InwardReportControllerBhtProfessionalsView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/creditPaymentTotalValue")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtCreditpaymenttotalvalue() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getCreditPaymentTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/inwardCharges")
    public ResponseEntity<List<InwardReportControllerBhtInwardChargesView>> apiInwardreportcontrollerbhtInwardcharges() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<String2Value4> legacyItems = bean.getInwardCharges();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtInwardChargesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtInwardChargesView(String string, double value1, double value2, double value3, double value4) {}

    private static InwardReportControllerBhtInwardChargesView toInwardReportControllerBhtInwardChargesView(String2Value4 source) {
        return source == null ? null : new InwardReportControllerBhtInwardChargesView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/opdSrviceGross")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtOpdsrvicegross() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getOpdSrviceGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/opdServiceMargin")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtOpdservicemargin() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getOpdServiceMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacyissuedtostopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyIssueDtosToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/finalBill")
    public ResponseEntity<InwardReportControllerBhtFinalBillView> apiInwardreportcontrollerbhtFinalbill() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(toInwardReportControllerBhtFinalBillView(bean.getFinalBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtFinalBillView(List<InwardReportControllerBhtFinalBillBackwardReferenceBillsView> backwardReferenceBills, double discount, double grantTotal, double netTotal, double paidAmount) {}

    private static InwardReportControllerBhtFinalBillView toInwardReportControllerBhtFinalBillView(Bill source) {
        return source == null ? null : new InwardReportControllerBhtFinalBillView(source.getBackwardReferenceBills() == null ? null : source.getBackwardReferenceBills().stream().map(item -> toInwardReportControllerBhtFinalBillBackwardReferenceBillsView(item)).toList(), source.getDiscount(), source.getGrantTotal(), source.getNetTotal(), source.getPaidAmount());
    }

    public record InwardReportControllerBhtFinalBillBackwardReferenceBillsView(String createdAt, String deptId, double netTotal) {}

    private static InwardReportControllerBhtFinalBillBackwardReferenceBillsView toInwardReportControllerBhtFinalBillBackwardReferenceBillsView(Bill source) {
        return source == null ? null : new InwardReportControllerBhtFinalBillBackwardReferenceBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportControllerBht/professionalPaymentDateBasis")
    public ResponseEntity<String> apiInwardreportcontrollerbhtProfessionalpaymentdatebasis() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getProfessionalPaymentDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterServiceChargeTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacyissuedtostopatientencounterservicechargetotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyIssueDtosToPatientEncounterServiceChargeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToPostDischargeReports")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetopostdischargereports() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToPostDischargeReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientLabItemList")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientlabitemlist() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientLabItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInwardPaymentBillListForDepartment")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinwardpaymentbilllistfordepartment(@RequestBody InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest body) {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setBhtNoFilter(body.bhtNoFilter());
        bean.setFromDate(dateValueFromDate);
        bean.setPatientNameFilter(body.patientNameFilter());
        bean.setToDate(dateValueToDate);
        bean.navigateToInwardPaymentBillListForDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest(String bhtNoFilter, String fromDate, String patientNameFilter, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paidbyPatientTotalValue")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPaidbypatienttotalvalue() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPaidbyPatientTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/inwardDiscount")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtInwarddiscount() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getInwardDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterGrossTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacyissuedtostopatientencountergrosstotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyIssueDtosToPatientEncounterGrossTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacynetsummarydtostopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyNetSummaryDtosToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/labBillItemsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtLabbillitemstopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getLabBillItemsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/fromDate")
    public ResponseEntity<Date> apiInwardreportcontrollerbhtFromdate() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyAndServiceItemListDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacyandserviceitemlistdto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyAndServiceItemListDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/patientNameFilter")
    public ResponseEntity<String> apiInwardreportcontrollerbhtPatientnamefilter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPatientNameFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/creditPayment")
    public ResponseEntity<List<InwardReportControllerBhtCreditPaymentView>> apiInwardreportcontrollerbhtCreditpayment() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<BillItem> legacyItems = bean.getCreditPayment();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtCreditPaymentView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtCreditPaymentView(InwardReportControllerBhtCreditPaymentBillView bill, String createdAt, double netValue) {}

    private static InwardReportControllerBhtCreditPaymentView toInwardReportControllerBhtCreditPaymentView(BillItem source) {
        return source == null ? null : new InwardReportControllerBhtCreditPaymentView(source.getBill() == null ? null : toInwardReportControllerBhtCreditPaymentBillView(source.getBill()), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getNetValue());
    }

    public record InwardReportControllerBhtCreditPaymentBillView(String deptId) {}

    private static InwardReportControllerBhtCreditPaymentBillView toInwardReportControllerBhtCreditPaymentBillView(Bill source) {
        return source == null ? null : new InwardReportControllerBhtCreditPaymentBillView(source.getDeptId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/roomGross")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtRoomgross() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getRoomGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/serviceBillDtosToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtServiceBillDtosToPatientEncounterView>> apiInwardreportcontrollerbhtServicebilldtostopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getServiceBillDtosToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtServiceBillDtosToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtServiceBillDtosToPatientEncounterView(String bhtNo, Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) String billTypeAtomic, Boolean cancelled, String createdAt, String deptId, BigDecimal discount, BigDecimal netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, BigDecimal serviceCharge, BigDecimal total) {}

    private static InwardReportControllerBhtServiceBillDtosToPatientEncounterView toInwardReportControllerBhtServiceBillDtosToPatientEncounterView(BillListReportDTO source) {
        return source == null ? null : new InwardReportControllerBhtServiceBillDtosToPatientEncounterView(source.getBhtNo(), source.getBillId(), null, source.getCancelled(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getDiscount(), source.getNetTotal(), null, source.getServiceCharge(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/timedServices")
    public ResponseEntity<List<InwardReportControllerBhtTimedServicesView>> apiInwardreportcontrollerbhtTimedservices() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<String1Value2> legacyItems = bean.getTimedServices();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtTimedServicesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtTimedServicesView(String string, double value1, double value2) {}

    private static InwardReportControllerBhtTimedServicesView toInwardReportControllerBhtTimedServicesView(String1Value2 source) {
        return source == null ? null : new InwardReportControllerBhtTimedServicesView(source.getString(), source.getValue1(), source.getValue2());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientServiceBillListDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientservicebilllistdto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientServiceBillListDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/onlyAdmissionsWithoutProfessionalFees")
    public ResponseEntity<Boolean> apiInwardreportcontrollerbhtOnlyadmissionswithoutprofessionalfees() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyAdmissionsWithoutProfessionalFees());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/professionalPaymentReportType")
    public ResponseEntity<String> apiInwardreportcontrollerbhtProfessionalpaymentreporttype() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getProfessionalPaymentReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterDiscountTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacyissuedtostopatientencounterdiscounttotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyIssueDtosToPatientEncounterDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToAdmissionProfile")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoadmissionprofile() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportControllerBht/roomAddition")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtRoomaddition() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getRoomAddition());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyIssueBillItemsToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPharmacyissuebillitemstopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyIssueBillItemsToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyItemListDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacyitemlistdto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyItemListDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/serviceIssueDtosToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtServiceIssueDtosToPatientEncounterView>> apiInwardreportcontrollerbhtServiceissuedtostopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<InpatientServiceIssueDTO> legacyItems = bean.getServiceIssueDtosToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtServiceIssueDtosToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtServiceIssueDtosToPatientEncounterView(String billCreatedAt, Boolean cancellation, String departmentName, String itemName, Double netValue, Boolean refund) {}

    private static InwardReportControllerBhtServiceIssueDtosToPatientEncounterView toInwardReportControllerBhtServiceIssueDtosToPatientEncounterView(InpatientServiceIssueDTO source) {
        return source == null ? null : new InwardReportControllerBhtServiceIssueDtosToPatientEncounterView(source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getCancellation(), source.getDepartmentName(), source.getItemName(), source.getNetValue(), source.getRefund());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/professionalPaymentSearchMode")
    public ResponseEntity<String> apiInwardreportcontrollerbhtProfessionalpaymentsearchmode() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getProfessionalPaymentSearchMode());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/inwardGross")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtInwardgross() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getInwardGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardReportControllerBht/navigateToInwardProfessionalPaymentReport")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinwardprofessionalpaymentreport() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInwardProfessionalPaymentReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyItemList")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacyitemlist() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/inwardNetValue")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtInwardnetvalue() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getInwardNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/timedDiscount")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtTimeddiscount() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getTimedDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/process")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtProcess() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.process();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/inwardMargin")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtInwardmargin() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getInwardMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/netTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtNettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToReprintServiceBill")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoreprintservicebill(@RequestParam(name = "billId", required = true) Long billId) {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToReprintServiceBill(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPaymentBillListDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpaymentbilllistdto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPaymentBillListDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/professionalGross")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtProfessionalgross() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getProfessionalGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/roomDiscount")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtRoomdiscount() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getRoomDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/labBillItemsToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtLabBillItemsToPatientEncounterView>> apiInwardreportcontrollerbhtLabbillitemstopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<BillItem> legacyItems = bean.getLabBillItemsToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtLabBillItemsToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtLabBillItemsToPatientEncounterView(InwardReportControllerBhtLabBillItemsToPatientEncounterBillView bill, InwardReportControllerBhtLabBillItemsToPatientEncounterItemView item, double netValue, Double qty) {}

    private static InwardReportControllerBhtLabBillItemsToPatientEncounterView toInwardReportControllerBhtLabBillItemsToPatientEncounterView(BillItem source) {
        return source == null ? null : new InwardReportControllerBhtLabBillItemsToPatientEncounterView(source.getBill() == null ? null : toInwardReportControllerBhtLabBillItemsToPatientEncounterBillView(source.getBill()), source.getItem() == null ? null : toInwardReportControllerBhtLabBillItemsToPatientEncounterItemView(source.getItem()), source.getNetValue(), source.getQty());
    }

    public record InwardReportControllerBhtLabBillItemsToPatientEncounterBillView(BillTypeAtomic billTypeAtomic) {}

    private static InwardReportControllerBhtLabBillItemsToPatientEncounterBillView toInwardReportControllerBhtLabBillItemsToPatientEncounterBillView(Bill source) {
        return source == null ? null : new InwardReportControllerBhtLabBillItemsToPatientEncounterBillView(source.getBillTypeAtomic());
    }

    public record InwardReportControllerBhtLabBillItemsToPatientEncounterItemView(String name, String printName) {}

    private static InwardReportControllerBhtLabBillItemsToPatientEncounterItemView toInwardReportControllerBhtLabBillItemsToPatientEncounterItemView(Item source) {
        return source == null ? null : new InwardReportControllerBhtLabBillItemsToPatientEncounterItemView(source.getName(), source.getPrintName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/timedGross")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtTimedgross() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getTimedGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paymentBillDtosToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPaymentbilldtostopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentBillDtosToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/opdServiceDiscount")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtOpdservicediscount() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getOpdServiceDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paymentBillDtosForDepartmentNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtPaymentbilldtosfordepartmentnettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentBillDtosForDepartmentNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/serviceIssueDtosToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtServiceissuedtostopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getServiceIssueDtosToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/opdNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtOpdnettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getOpdNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/total")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtTotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacyrequestedandissuedoverviewinpharmacy() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientServiceItemListDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientserviceitemlistdto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientServiceItemListDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paymentBillDtosToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtPaymentBillDtosToPatientEncounterView>> apiInwardreportcontrollerbhtPaymentbilldtostopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getPaymentBillDtosToPatientEncounter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtPaymentBillDtosToPatientEncounterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtPaymentBillDtosToPatientEncounterView(String bhtNo, Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) String billTypeAtomic, Boolean cancelled, String createdAt, String deptId, BigDecimal discount, BigDecimal netTotal, String paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, BigDecimal total) {}

    private static InwardReportControllerBhtPaymentBillDtosToPatientEncounterView toInwardReportControllerBhtPaymentBillDtosToPatientEncounterView(BillListReportDTO source) {
        return source == null ? null : new InwardReportControllerBhtPaymentBillDtosToPatientEncounterView(source.getBhtNo(), source.getBillId(), null, source.getCancelled(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getDiscount(), source.getNetTotal(), source.getPaymentMethod(), null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounter")
    public ResponseEntity<List<InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView>> apiInwardreportcontrollerbhtPharmacynetsummarydtostopatientencounter() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<InpatientPharmacyNetSummaryDTO> legacyItems = bean.getPharmacyNetSummaryDtosToPatientEncounter();
        boolean g549 = gates.g549();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView(legacyItem, g549)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView(String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double netDiscount, @JsonInclude(JsonInclude.Include.NON_NULL) Double netGrossValue, Double netQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double netServiceCharge, Double netValue) {}

    private static InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView toInwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView(InpatientPharmacyNetSummaryDTO source, boolean g549) {
        return source == null ? null : new InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView(source.getItemName(), g549 ? (source.getNetDiscount()) : null, g549 ? (source.getNetGrossValue()) : null, source.getNetQty(), g549 ? (source.getNetServiceCharge()) : null, source.getNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/paymentBillDtosForDepartment")
    public ResponseEntity<List<InwardReportControllerBhtPaymentBillDtosForDepartmentView>> apiInwardreportcontrollerbhtPaymentbilldtosfordepartment() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        List<BillListReportDTO> legacyItems = bean.getPaymentBillDtosForDepartment();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportControllerBhtPaymentBillDtosForDepartmentView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportControllerBhtPaymentBillDtosForDepartmentView(String bhtNo, Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) String billTypeAtomic, Boolean cancelled, String createdAt, String createdUserName, String deptId, BigDecimal discount, BigDecimal netTotal, String patientName, String paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, BigDecimal total) {}

    private static InwardReportControllerBhtPaymentBillDtosForDepartmentView toInwardReportControllerBhtPaymentBillDtosForDepartmentView(BillListReportDTO source) {
        return source == null ? null : new InwardReportControllerBhtPaymentBillDtosForDepartmentView(source.getBhtNo(), source.getBillId(), null, source.getCancelled(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatedUserName(), source.getDeptId(), source.getDiscount(), source.getNetTotal(), source.getPatientName(), source.getPaymentMethod(), null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/toDate")
    public ResponseEntity<Date> apiInwardreportcontrollerbhtTodate() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportControllerBht/serviceBillDtosToPatientEncounterNetTotal")
    public ResponseEntity<Double> apiInwardreportcontrollerbhtServicebilldtostopatientencounternettotal() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        return ResponseEntity.ok(bean.getServiceBillDtosToPatientEncounterNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyNetSummaryDto")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacynetsummarydto() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyNetSummaryDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportControllerBht (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportControllerBht/navigateToInpatientPharmacyItemListForPharmacy")
    public ResponseEntity<Void> apiInwardreportcontrollerbhtNavigatetoinpatientpharmacyitemlistforpharmacy() {
        InwardReportControllerBht bean = inwardReportControllerBhtProvider.getObject();
        bean.navigateToInpatientPharmacyItemListForPharmacy();
        return ResponseEntity.noContent().build();
    }
}
