package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.inward.InwardReportController1;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.PatientRoom;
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
public class RhInwardReportController1Endpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<InwardReportController1> inwardReportController1Provider;

    public RhInwardReportController1Endpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<InwardReportController1> inwardReportController1Provider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.inwardReportController1Provider = inwardReportController1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/commitmentBalanceTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Commitmentbalancetotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getCommitmentBalanceTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardMedicieneNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardmedicienenetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardMedicieneNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardDiscount")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwarddiscount() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/opdServiceDiscount")
    public ResponseEntity<Double> apiInwardreportcontroller1Opdservicediscount() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getOpdServiceDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/finalValues")
    public ResponseEntity<List<InwardReportController1FinalValuesView>> apiInwardreportcontroller1Finalvalues() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        List<String1Value2> legacyItems = bean.getFinalValues();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportController1FinalValuesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportController1FinalValuesView(String string, double value1) {}

    private static InwardReportController1FinalValuesView toInwardReportController1FinalValuesView(String1Value2 source) {
        return source == null ? null : new InwardReportController1FinalValuesView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardMargin")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardmargin() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/commitmentProcessedAt")
    public ResponseEntity<Date> apiInwardreportcontroller1Commitmentprocessedat() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getCommitmentProcessedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportController1/resetCreditCompanyReports")
    public ResponseEntity<Void> apiInwardreportcontroller1Resetcreditcompanyreports() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        bean.resetCreditCompanyReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardGeneralIssuingNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardgeneralissuingnetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardGeneralIssuingNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/fromDate")
    public ResponseEntity<Date> apiInwardreportcontroller1Fromdate() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController1/debtorOutstandingTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Debtoroutstandingtotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getDebtorOutstandingTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/opdSrviceGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Opdsrvicegross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getOpdSrviceGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/dateBasis")
    public ResponseEntity<String> apiInwardreportcontroller1Datebasis() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/timedGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Timedgross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getTimedGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/outstandingOnly")
    public ResponseEntity<Boolean> apiInwardreportcontroller1Outstandingonly() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.isOutstandingOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController1/paidbyPatientTotalValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Paidbypatienttotalvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getPaidbyPatientTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/timedServices")
    public ResponseEntity<List<InwardReportController1TimedServicesView>> apiInwardreportcontroller1Timedservices() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        List<String1Value2> legacyItems = bean.getTimedServices();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportController1TimedServicesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportController1TimedServicesView(String string, double value1, double value2) {}

    private static InwardReportController1TimedServicesView toInwardReportController1TimedServicesView(String1Value2 source) {
        return source == null ? null : new InwardReportController1TimedServicesView(source.getString(), source.getValue1(), source.getValue2());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/timedDiscount")
    public ResponseEntity<Double> apiInwardreportcontroller1Timeddiscount() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getTimedDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/commitmentPaidTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Commitmentpaidtotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getCommitmentPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/toDate")
    public ResponseEntity<Date> apiInwardreportcontroller1Todate() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/professionalGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Professionalgross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getProfessionalGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardreportcontroller1Admissionstatus() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController1/debtorPaidTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Debtorpaidtotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getDebtorPaidTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/roomGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Roomgross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getRoomGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController1/paidbyPatient")
    public ResponseEntity<List<InwardReportController1PaidbyPatientView>> apiInwardreportcontroller1Paidbypatient() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        List<Bill> legacyItems = bean.getPaidbyPatient();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportController1PaidbyPatientView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportController1PaidbyPatientView(String createdAt, String deptId, double netTotal) {}

    private static InwardReportController1PaidbyPatientView toInwardReportController1PaidbyPatientView(Bill source) {
        return source == null ? null : new InwardReportController1PaidbyPatientView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportController1/processForItemsWithInwardMatrix")
    public ResponseEntity<Void> apiInwardreportcontroller1Processforitemswithinwardmatrix(@RequestBody InwardReportController1ProcessForItemsWithInwardMatrixRequest body) {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.processForItemsWithInwardMatrix();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardReportController1ProcessForItemsWithInwardMatrixRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardreportcontroller1Paymentmethod() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardCharges")
    public ResponseEntity<List<InwardReportController1InwardChargesView>> apiInwardreportcontroller1Inwardcharges() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        List<String2Value4> legacyItems = bean.getInwardCharges();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportController1InwardChargesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportController1InwardChargesView(String string, double value1, double value2, double value3, double value4) {}

    private static InwardReportController1InwardChargesView toInwardReportController1InwardChargesView(String2Value4 source) {
        return source == null ? null : new InwardReportController1InwardChargesView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3(), source.getValue4());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/reportType")
    public ResponseEntity<String> apiInwardreportcontroller1Reporttype() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/toDatePaid")
    public ResponseEntity<Date> apiInwardreportcontroller1Todatepaid() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getToDatePaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardnetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billFeeNet")
    public ResponseEntity<Double> apiInwardreportcontroller1Billfeenet() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillFeeNet());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardAdmissionFeeNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardadmissionfeenetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardAdmissionFeeNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billFeeMargin")
    public ResponseEntity<Double> apiInwardreportcontroller1Billfeemargin() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillFeeMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/patientRooms")
    public ResponseEntity<List<InwardReportController1PatientRoomsView>> apiInwardreportcontroller1Patientrooms() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        List<PatientRoom> legacyItems = bean.getPatientRooms();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportController1PatientRoomsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportController1PatientRoomsView(double addedAdministrationCharge, double addedLinenCharge, double addedMaintainCharge, double addedMedicalCareCharge, double addedMoCharge, double addedNursingCharge, double addedRoomCharge, String admittedAt, double calculatedAdministrationCharge, double calculatedLinenCharge, double calculatedMaintainCharge, double calculatedMedicalCareCharge, double calculatedMoCharge, double calculatedNursingCharge, double calculatedRoomCharge, String dischargedAt, double discountAdministrationCharge, double discountLinenCharge, double discountMaintainCharge, double discountMedicalCareCharge, double discountMoCharge, double discountNursingCharge, double discountRoomCharge, InwardReportController1PatientRoomsPatientEncounterView patientEncounter, long tmpStayedTime) {}

    private static InwardReportController1PatientRoomsView toInwardReportController1PatientRoomsView(PatientRoom source) {
        return source == null ? null : new InwardReportController1PatientRoomsView(source.getAddedAdministrationCharge(), source.getAddedLinenCharge(), source.getAddedMaintainCharge(), source.getAddedMedicalCareCharge(), source.getAddedMoCharge(), source.getAddedNursingCharge(), source.getAddedRoomCharge(), source.getAdmittedAt() == null ? "" : String.valueOf(source.getAdmittedAt()), source.getCalculatedAdministrationCharge(), source.getCalculatedLinenCharge(), source.getCalculatedMaintainCharge(), source.getCalculatedMedicalCareCharge(), source.getCalculatedMoCharge(), source.getCalculatedNursingCharge(), source.getCalculatedRoomCharge(), source.getDischargedAt() == null ? "" : String.valueOf(source.getDischargedAt()), source.getDiscountAdministrationCharge(), source.getDiscountLinenCharge(), source.getDiscountMaintainCharge(), source.getDiscountMedicalCareCharge(), source.getDiscountMoCharge(), source.getDiscountNursingCharge(), source.getDiscountRoomCharge(), source.getPatientEncounter() == null ? null : toInwardReportController1PatientRoomsPatientEncounterView(source.getPatientEncounter()), source.getTmpStayedTime());
    }

    public record InwardReportController1PatientRoomsPatientEncounterView(String bhtNo) {}

    private static InwardReportController1PatientRoomsPatientEncounterView toInwardReportController1PatientRoomsPatientEncounterView(PatientEncounter source) {
        return source == null ? null : new InwardReportController1PatientRoomsPatientEncounterView(source.getBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/roomDiscount")
    public ResponseEntity<Double> apiInwardreportcontroller1Roomdiscount() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getRoomDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportController1/debtorBillTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Debtorbilltotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getDebtorBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/professionalGrossPaid")
    public ResponseEntity<Double> apiInwardreportcontroller1Professionalgrosspaid() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getProfessionalGrossPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billItemNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Billitemnetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillItemNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/fromDatePaid")
    public ResponseEntity<Date> apiInwardreportcontroller1Fromdatepaid() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getFromDatePaid());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/commitmentTotal")
    public ResponseEntity<Double> apiInwardreportcontroller1Commitmenttotal() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getCommitmentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/opdServiceNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Opdservicenetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getOpdServiceNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billFeeDiscount")
    public ResponseEntity<Double> apiInwardreportcontroller1Billfeediscount() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillFeeDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/opdServiceMargin")
    public ResponseEntity<Double> apiInwardreportcontroller1Opdservicemargin() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getOpdServiceMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/creditPaymentTotalValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Creditpaymenttotalvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getCreditPaymentTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardgross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billfeePaidValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Billfeepaidvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillfeePaidValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/billFreeGross")
    public ResponseEntity<Double> apiInwardreportcontroller1Billfreegross() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getBillFreeGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReportController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportController1/inwardOutSideNetValue")
    public ResponseEntity<Double> apiInwardreportcontroller1Inwardoutsidenetvalue() {
        InwardReportController1 bean = inwardReportController1Provider.getObject();
        return ResponseEntity.ok(bean.getInwardOutSideNetValue());
    }
}
