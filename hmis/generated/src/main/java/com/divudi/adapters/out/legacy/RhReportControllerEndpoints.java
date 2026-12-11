package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.ReportController;
import com.divudi.adapters.out.legacy.core.data.CategoryCount;
import com.divudi.core.data.ItemCount;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.data.dto.DurationServiceReportDTO;
import com.divudi.domain.core.data.dto.PatientJourneyRow;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.light.common.PrescriptionSummaryReportRow;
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
public class RhReportControllerEndpoints {

    private final ObjectProvider<ReportController> reportControllerProvider;

    public RhReportControllerEndpoints(ObjectProvider<ReportController> reportControllerProvider) {
        this.reportControllerProvider = reportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSurgeryCountDoctorWise")
    public ResponseEntity<Void> apiReportcontrollerNavigatetosurgerycountdoctorwise() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSurgeryCountDoctorWise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLeaveSummeryReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoleavesummeryreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLeaveSummeryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalAverage")
    public ResponseEntity<String> apiReportcontrollerTotalaverage() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAverage());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/inpatientDirectIssueTotalQty")
    public ResponseEntity<Double> apiReportcontrollerInpatientdirectissuetotalqty() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInpatientDirectIssueTotalQty());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalDiscount")
    public ResponseEntity<Double> apiReportcontrollerTotaldiscount() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToClosingStockReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoclosingstockreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToClosingStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/reportType")
    public ResponseEntity<String> apiReportcontrollerReporttype() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToRosterTimeAndVerifyTime")
    public ResponseEntity<Void> apiReportcontrollerNavigatetorostertimeandverifytime() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToRosterTimeAndVerifyTime();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToMonthEndEmployeeNoPayReportByMinutes")
    public ResponseEntity<Void> apiReportcontrollerNavigatetomonthendemployeenopayreportbyminutes() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToMonthEndEmployeeNoPayReportByMinutes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToConsumptionDto")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoconsumptiondto() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToConsumptionDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdmissionReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadmissionreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdmissionReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToPatientJourney")
    public ResponseEntity<Void> apiReportcontrollerNavigatetopatientjourney() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToPatientJourney();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalCount")
    public ResponseEntity<Double> apiReportcontrollerTotalcount() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEPF")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoepf() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEPF();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/siteIds")
    public ResponseEntity<List<String>> apiReportcontrollerSiteids() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSiteIds());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFingerAnalysisReportBySalaryCycle")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofingeranalysisreportbysalarycycle() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFingerAnalysisReportBySalaryCycle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToPrescriptionSummaryReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoprescriptionsummaryreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToPrescriptionSummaryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/serviceGroup")
    public ResponseEntity<String> apiReportcontrollerServicegroup() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getServiceGroup());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToOtRoomWiseSergeryCount")
    public ResponseEntity<Void> apiReportcontrollerNavigatetootroomwisesergerycount() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToOtRoomWiseSergeryCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalNetHosFee")
    public ResponseEntity<Double> apiReportcontrollerTotalnethosfee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSurgeryCountTypeWise")
    public ResponseEntity<Void> apiReportcontrollerNavigatetosurgerycounttypewise() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSurgeryCountTypeWise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/inpatientDirectIssueTotalRetail")
    public ResponseEntity<Double> apiReportcontrollerInpatientdirectissuetotalretail() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInpatientDirectIssueTotalRetail());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalCCFee")
    public ResponseEntity<Double> apiReportcontrollerTotalccfee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCCFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalHosFee")
    public ResponseEntity<Double> apiReportcontrollerTotalhosfee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStockTransferReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostocktransferreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStockTransferReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCBalanceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccbalancereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCBalanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdditionalFormReportVerification")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadditionalformreportverification() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdditionalFormReportVerification();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigatetoOPDLabReportByMenu")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoopdlabreportbymenu() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigatetoOPDLabReportByMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExcessSearch")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexcesssearch() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExcessSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/ccFeeTotal")
    public ResponseEntity<Double> apiReportcontrollerCcfeetotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToPoStatusReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetopostatusreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToPoStatusReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/netTotal")
    public ResponseEntity<Double> apiReportcontrollerNettotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAfterStockTaking")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoafterstocktaking() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAfterStockTaking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToGrn")
    public ResponseEntity<Void> apiReportcontrollerNavigatetogrn() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToGrn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdmissionCountPaymentTypeWise")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadmissioncountpaymenttypewise() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdmissionCountPaymentTypeWise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/staffFeeTotal")
    public ResponseEntity<Double> apiReportcontrollerStafffeetotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExternalLaboratoryWorkloadReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexternallaboratoryworkloadreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExternalLaboratoryWorkloadReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToDashboard")
    public ResponseEntity<Void> apiReportcontrollerNavigatetodashboard() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalNetTotal")
    public ResponseEntity<Double> apiReportcontrollerTotalnettotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSugeryStatus")
    public ResponseEntity<Void> apiReportcontrollerNavigatetosugerystatus() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSugeryStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSpecialityDoctorWiseIncome")
    public ResponseEntity<Void> apiReportcontrollerNavigatetospecialitydoctorwiseincome() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSpecialityDoctorWiseIncome();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToMonthEndEmployeeSummery")
    public ResponseEntity<Void> apiReportcontrollerNavigatetomonthendemployeesummery() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToMonthEndEmployeeSummery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportController/processCurrentCollectionCenterBalance")
    public ResponseEntity<Void> apiReportcontrollerProcesscurrentcollectioncenterbalance() {
        ReportController bean = reportControllerProvider.getObject();
        bean.processCurrentCollectionCenterBalance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToconsumption")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoconsumption() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToconsumption();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCBillItemListReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccbillitemlistreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCBillItemListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToInvestigationMonthEndDetails")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoinvestigationmonthenddetails() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToInvestigationMonthEndDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToInvestigationMonthEndSummery")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoinvestigationmonthendsummery() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToInvestigationMonthEndSummery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToIpUnsettledInvoices")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoipunsettledinvoices() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToIpUnsettledInvoices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCStatementReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccstatementreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCStatementReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdmissionDischargeReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadmissiondischargereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdmissionDischargeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCRouteAnalysisReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccrouteanalysisreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCRouteAnalysisReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExcessAge")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexcessage() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExcessAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCourierLabReportsPrint")
    public ResponseEntity<Void> apiReportcontrollerNavigatetocourierlabreportsprint() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCourierLabReportsPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSampleCarrierReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetosamplecarrierreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSampleCarrierReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSlowFastNoneMovement")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoslowfastnonemovement() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSlowFastNoneMovement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToTestWiseCountReports")
    public ResponseEntity<Void> apiReportcontrollerNavigatetotestwisecountreports() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToTestWiseCountReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCBillWiseDetailReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccbillwisedetailreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCBillWiseDetailReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToBatchWiseStockReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetobatchwisestockreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToBatchWiseStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToBeforeStockTaking")
    public ResponseEntity<Void> apiReportcontrollerNavigatetobeforestocktaking() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToBeforeStockTaking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeToRetired")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeetoretired() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeToRetired();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLateLeaveDetails")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolateleavedetails() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLateLeaveDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/hospitalFeeTotal")
    public ResponseEntity<Double> apiReportcontrollerHospitalfeetotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToHeadCountReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoheadcountreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToHeadCountReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExcessSearchCreditCompany")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexcesssearchcreditcompany() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExcessSearchCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/makeNull")
    public ResponseEntity<Void> apiReportcontrollerMakenull() {
        ReportController bean = reportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToManagementHospitalCensusReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetomanagementhospitalcensusreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToManagementHospitalCensusReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdmissionCategoryWiseAdmission")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadmissioncategorywiseadmission() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdmissionCategoryWiseAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToGrnReturnVarianceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetogrnreturnvariancereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToGrnReturnVarianceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/processIncomeBillCounts")
    public ResponseEntity<Void> apiReportcontrollerProcessincomebillcounts() {
        ReportController bean = reportControllerProvider.getObject();
        bean.processIncomeBillCounts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStockLedger")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostockledger() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStockLedger();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToManagementAdmissionCountReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetomanagementadmissioncountreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToManagementAdmissionCountReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExcessAgeCreditCompany")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexcessagecreditcompany() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExcessAgeCreditCompany();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCollectionCenterStatement")
    public ResponseEntity<Void> apiReportcontrollerNavigatetocollectioncenterstatement() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCollectionCenterStatement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/invoiceFromDate")
    public ResponseEntity<Date> apiReportcontrollerInvoicefromdate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToGoodInTransit")
    public ResponseEntity<Void> apiReportcontrollerNavigatetogoodintransit() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToGoodInTransit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToTestWiseCountReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetotestwisecountreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToTestWiseCountReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStockLedgerDto")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostockledgerdto() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStockLedgerDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeWorkedDayReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeeworkeddayreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeWorkedDayReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLeaveReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoleavereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLeaveReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLateInAndEarlyOut")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolateinandearlyout() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLateInAndEarlyOut();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetGrnReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassetgrnreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetGrnReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAnnualTestStatistics")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoannualteststatistics() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAnnualTestStatistics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToMonthendEmployeeWorkingTimeAndOvertime")
    public ResponseEntity<Void> apiReportcontrollerNavigatetomonthendemployeeworkingtimeandovertime() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToMonthendEmployeeWorkingTimeAndOvertime();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportController/totalProfitMargin")
    public ResponseEntity<Double> apiReportcontrollerTotalprofitmargin() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalProfitMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLaboratoryWorkloadReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolaboratoryworkloadreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLaboratoryWorkloadReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeAssetIssue")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeeassetissue() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeAssetIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCCurrentBalanceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetocccurrentbalancereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCCurrentBalanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFixedAssetIssue")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofixedassetissue() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFixedAssetIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/reportList")
    public ResponseEntity<List<ReportControllerReportListView>> apiReportcontrollerReportlist() {
        ReportController bean = reportControllerProvider.getObject();
        List<CategoryCount> legacyItems = bean.getReportList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportControllerReportListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportControllerReportListView(String category, List<ReportControllerReportListItemsView> items, Long total) {}

    private static ReportControllerReportListView toReportControllerReportListView(CategoryCount source) {
        return source == null ? null : new ReportControllerReportListView(source.getCategory(), source.getItems() == null ? null : source.getItems().stream().map(item -> toReportControllerReportListItemsView(item)).toList(), source.getTotal());
    }

    public record ReportControllerReportListItemsView(Long testCount, String testName) {}

    private static ReportControllerReportListItemsView toReportControllerReportListItemsView(ItemCount source) {
        return source == null ? null : new ReportControllerReportListItemsView(source.getTestCount(), source.getTestName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/invoiceNumber")
    public ResponseEntity<String> apiReportcontrollerInvoicenumber() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/priorityType")
    public ResponseEntity<String> apiReportcontrollerPrioritytype() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPriorityType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/selectedVoucherStatusOnDebtorSettlement")
    public ResponseEntity<String> apiReportcontrollerSelectedvoucherstatusondebtorsettlement() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedVoucherStatusOnDebtorSettlement());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToReferringDoctorWiseRevenueDto")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoreferringdoctorwiserevenuedto() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToReferringDoctorWiseRevenueDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeEndofProbation")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeeendofprobation() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeEndofProbation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToInpatientDirectIssueReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoinpatientdirectissuereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToInpatientDirectIssueReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFingerPrintRecordNoShiftSettled")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofingerprintrecordnoshiftsettled() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFingerPrintRecordNoShiftSettled();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCBookWiseDetail")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccbookwisedetail() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCBookWiseDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportController/patientInvestigationStatus")
    public ResponseEntity<PatientInvestigationStatus> apiReportcontrollerPatientinvestigationstatus() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientInvestigationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLeaveReportSummery")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoleavereportsummery() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLeaveReportSummery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToTurnAroundTimeHourly")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoturnaroundtimehourly() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToTurnAroundTimeHourly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCWiseSummaryReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccwisesummaryreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCWiseSummaryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToDiscount")
    public ResponseEntity<Void> apiReportcontrollerNavigatetodiscount() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToDiscount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStaffPayrollAccountant")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostaffpayrollaccountant() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStaffPayrollAccountant();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetTransferReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassettransferreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetTransferReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToOutsidePayment")
    public ResponseEntity<Void> apiReportcontrollerNavigatetooutsidepayment() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToOutsidePayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalProFee")
    public ResponseEntity<Double> apiReportcontrollerTotalprofee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalProFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportController/showPaymentData")
    public ResponseEntity<Boolean> apiReportcontrollerShowpaymentdata() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowPaymentData());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToTurnAroundTimeDetails")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoturnaroundtimedetails() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToTurnAroundTimeDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportController/navigateToCostOfGoodSoldReports")
    public ResponseEntity<Void> apiReportcontrollerNavigatetocostofgoodsoldreports() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCostOfGoodSoldReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCBookReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccbookreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCBookReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCWiseInvoiceListReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccwiseinvoicelistreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCWiseInvoiceListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToRoomChange")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoroomchange() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToRoomChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/type")
    public ResponseEntity<String> apiReportcontrollerType() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFingerPrintApprove")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofingerprintapprove() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFingerPrintApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFingerPrintRecordByVerified")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofingerprintrecordbyverified() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFingerPrintRecordByVerified();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLabRegisterReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolabregisterreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLabRegisterReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSpecialityWiseDemograhicData")
    public ResponseEntity<Void> apiReportcontrollerNavigatetospecialitywisedemograhicdata() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSpecialityWiseDemograhicData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/fromDate")
    public ResponseEntity<Date> apiReportcontrollerFromdate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToOpdWeeklyReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoopdweeklyreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToOpdWeeklyReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/phn")
    public ResponseEntity<String> apiReportcontrollerPhn() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPhn());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/toDate")
    public ResponseEntity<Date> apiReportcontrollerTodate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToROOMOCCUPANCY")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoroomoccupancy() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToROOMOCCUPANCY();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCReportsPrint")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccreportsprint() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCReportsPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToRoomOccupancyReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoroomoccupancyreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToRoomOccupancyReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLabReportsTestCount")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolabreportstestcount() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLabReportsTestCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetRegister")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassetregister() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetRegister();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLabPeakHourStatistics")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolabpeakhourstatistics() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLabPeakHourStatistics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLabInvetigationWiseReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolabinvetigationwisereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLabInvetigationWiseReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/patientJourneyRows")
    public ResponseEntity<List<ReportControllerPatientJourneyRowsView>> apiReportcontrollerPatientjourneyrows() {
        ReportController bean = reportControllerProvider.getObject();
        List<PatientJourneyRow> legacyItems = bean.getPatientJourneyRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportControllerPatientJourneyRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportControllerPatientJourneyRowsView(String description, String transactionDate, String transactionName, String transactionNumber, String userName, String visitNo) {}

    private static ReportControllerPatientJourneyRowsView toReportControllerPatientJourneyRowsView(PatientJourneyRow source) {
        return source == null ? null : new ReportControllerPatientJourneyRowsView(source.getDescription(), source.getTransactionDate() == null ? "" : String.valueOf(source.getTransactionDate()), source.getTransactionName(), source.getTransactionNumber(), source.getUserName(), source.getVisitNo());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeWorkedDayReportSalaryCycle")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeeworkeddayreportsalarycycle() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeWorkedDayReportSalaryCycle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/serviceAddedFromDate")
    public ResponseEntity<Date> apiReportcontrollerServiceaddedfromdate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getServiceAddedFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalAdditionalFee")
    public ResponseEntity<Double> apiReportcontrollerTotaladditionalfee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAdditionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToFingerPrintRecordByLogged")
    public ResponseEntity<Void> apiReportcontrollerNavigatetofingerprintrecordbylogged() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToFingerPrintRecordByLogged();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/reportTemplateFileIndexName")
    public ResponseEntity<String> apiReportcontrollerReporttemplatefileindexname() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportTemplateFileIndexName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/reportOpdServiceCount")
    public ResponseEntity<List<ReportControllerReportOpdServiceCountView>> apiReportcontrollerReportopdservicecount() {
        ReportController bean = reportControllerProvider.getObject();
        List<ItemCount> legacyItems = bean.getReportOpdServiceCount();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportControllerReportOpdServiceCountView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportControllerReportOpdServiceCountView(String doctor, Long doctorId, String service, Long serviceCount, Long serviceId) {}

    private static ReportControllerReportOpdServiceCountView toReportControllerReportOpdServiceCountView(ItemCount source) {
        return source == null ? null : new ReportControllerReportOpdServiceCountView(source.getDoctor(), source.getDoctorId(), source.getService(), source.getServiceCount(), source.getServiceId());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/totalReagentFee")
    public ResponseEntity<Double> apiReportcontrollerTotalreagentfee() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalReagentFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/inpatientDirectIssueTotalCost")
    public ResponseEntity<Double> apiReportcontrollerInpatientdirectissuetotalcost() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInpatientDirectIssueTotalCost());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLeaveForm")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoleaveform() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLeaveForm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToVerifiedReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoverifiedreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToVerifiedReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToGrnReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetogrnreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToGrnReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportController/navigateToCostOfGoodsSold")
    public ResponseEntity<Void> apiReportcontrollerNavigatetocostofgoodssold() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCostOfGoodsSold();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStaffShiftReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostaffshiftreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStaffShiftReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/serviceAddedToDate")
    public ResponseEntity<Date> apiReportcontrollerServiceaddedtodate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getServiceAddedToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportController/navigateToCCInvestigationListReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccinvestigationlistreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCInvestigationListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToNopayandSalaryAllowanceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetonopayandsalaryallowancereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToNopayandSalaryAllowanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/voucherStatusOnDebtorSettlement")
    public ResponseEntity<List<String>> apiReportcontrollerVoucherstatusondebtorsettlement() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVoucherStatusOnDebtorSettlement());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToOnlineFormStatus")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoonlineformstatus() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToOnlineFormStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/durationServiceReportRows")
    public ResponseEntity<List<ReportControllerDurationServiceReportRowsView>> apiReportcontrollerDurationservicereportrows() {
        ReportController bean = reportControllerProvider.getObject();
        List<DurationServiceReportDTO> legacyItems = bean.getDurationServiceReportRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportControllerDurationServiceReportRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportControllerDurationServiceReportRowsView(Double adjustedAmount, Double basePrice, String bhtNo, @JsonInclude(JsonInclude.Include.NON_NULL) String checkedAt, String checkedByName, String consultantName, String creatingLocation, String creatorName, Double discountAmount, String duration, String endTime, String mrnNo, Double patientAmount, String serviceDepartmentName, String serviceGroupName, String serviceName, Double sponsorDiscount, Double sponsorNet, String startTime, String surgeryName, Title title) {}

    private static ReportControllerDurationServiceReportRowsView toReportControllerDurationServiceReportRowsView(DurationServiceReportDTO source) {
        return source == null ? null : new ReportControllerDurationServiceReportRowsView(source.getAdjustedAmount(), source.getBasePrice(), source.getBhtNo(), null, source.getCheckedByName(), source.getConsultantName(), source.getCreatingLocation(), source.getCreatorName(), source.getDiscountAmount(), source.getDuration(), source.getEndTime() == null ? "" : String.valueOf(source.getEndTime()), source.getMrnNo(), source.getPatientAmount(), source.getServiceDepartmentName(), source.getServiceGroupName(), source.getServiceName(), source.getSponsorDiscount(), source.getSponsorNet(), source.getStartTime() == null ? "" : String.valueOf(source.getStartTime()), source.getSurgeryName(), source.getTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAdmissionCountConsultationWise")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoadmissioncountconsultationwise() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAdmissionCountConsultationWise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToDepartmentReports")
    public ResponseEntity<Void> apiReportcontrollerNavigatetodepartmentreports() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToDepartmentReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToSurgeryWiseCount")
    public ResponseEntity<Void> apiReportcontrollerNavigatetosurgerywisecount() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToSurgeryWiseCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToLabOrganismAntibioticSensitivityReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetolaborganismantibioticsensitivityreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToLabOrganismAntibioticSensitivityReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetWarentyExpireReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassetwarentyexpirereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetWarentyExpireReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStaffShiftDetailsByStaff")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostaffshiftdetailsbystaff() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStaffShiftDetailsByStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/invoiceToDate")
    public ResponseEntity<Date> apiReportcontrollerInvoicetodate() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAttendanceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoattendancereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAttendanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/visitType")
    public ResponseEntity<String> apiReportcontrollerVisittype() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToETF")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoetf() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToETF();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/grossFeeTotal")
    public ResponseEntity<Double> apiReportcontrollerGrossfeetotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrossFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToExpiryItem")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoexpiryitem() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToExpiryItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetAmcExpiryReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassetamcexpiryreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetAmcExpiryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToEmployeeDetails")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoemployeedetails() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToEmployeeDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToCCReceiptReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoccreceiptreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToCCReceiptReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/prescriptionSummaryReportRows")
    public ResponseEntity<List<ReportControllerPrescriptionSummaryReportRowsView>> apiReportcontrollerPrescriptionsummaryreportrows() {
        ReportController bean = reportControllerProvider.getObject();
        List<PrescriptionSummaryReportRow> legacyItems = bean.getPrescriptionSummaryReportRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportControllerPrescriptionSummaryReportRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportControllerPrescriptionSummaryReportRowsView(Long doctorId, String doctorName, Long prescriptionCount, Double prescriptionValue) {}

    private static ReportControllerPrescriptionSummaryReportRowsView toReportControllerPrescriptionSummaryReportRowsView(PrescriptionSummaryReportRow source) {
        return source == null ? null : new ReportControllerPrescriptionSummaryReportRowsView(source.getDoctorId(), source.getDoctorName(), source.getPrescriptionCount(), source.getPrescriptionValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToIncomeBillCountReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoincomebillcountreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToIncomeBillCountReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToAssetAmcReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoassetamcreport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToAssetAmcReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportController/totalInvoiceAmount")
    public ResponseEntity<Double> apiReportcontrollerTotalinvoiceamount() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalInvoiceAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToIpServiceReport")
    public ResponseEntity<Void> apiReportcontrollerNavigatetoipservicereport() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToIpServiceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportController/navigateToStaffSalaryBankWise")
    public ResponseEntity<Void> apiReportcontrollerNavigatetostaffsalarybankwise() {
        ReportController bean = reportControllerProvider.getObject();
        bean.navigateToStaffSalaryBankWise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportController/discountTotal")
    public ResponseEntity<Double> apiReportcontrollerDiscounttotal() {
        ReportController bean = reportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountTotal());
    }
}
