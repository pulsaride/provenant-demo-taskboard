// Typed client of the REST endpoints that replace the JSF backing bean `reportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientInvestigationStatus, ReportControllerDurationServiceReportRowsView, ReportControllerPatientJourneyRowsView, ReportControllerPrescriptionSummaryReportRowsView, ReportControllerReportListView, ReportControllerReportOpdServiceCountView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportController/ccFeeTotal */
  getCcFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/ccFeeTotal');
  }

  /** GET /api/reportController/discountTotal */
  getDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/discountTotal');
  }

  /** GET /api/reportController/durationServiceReportRows */
  getDurationServiceReportRows(): Observable<ReportControllerDurationServiceReportRowsView[]> {
    return this.http.get<ReportControllerDurationServiceReportRowsView[]>('/api/reportController/durationServiceReportRows');
  }

  /** GET /api/reportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/fromDate');
  }

  /** GET /api/reportController/grossFeeTotal */
  getGrossFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/grossFeeTotal');
  }

  /** GET /api/reportController/hospitalFeeTotal */
  getHospitalFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/hospitalFeeTotal');
  }

  /** GET /api/reportController/inpatientDirectIssueTotalCost */
  getInpatientDirectIssueTotalCost(): Observable<number> {
    return this.http.get<number>('/api/reportController/inpatientDirectIssueTotalCost');
  }

  /** GET /api/reportController/inpatientDirectIssueTotalQty */
  getInpatientDirectIssueTotalQty(): Observable<number> {
    return this.http.get<number>('/api/reportController/inpatientDirectIssueTotalQty');
  }

  /** GET /api/reportController/inpatientDirectIssueTotalRetail */
  getInpatientDirectIssueTotalRetail(): Observable<number> {
    return this.http.get<number>('/api/reportController/inpatientDirectIssueTotalRetail');
  }

  /** GET /api/reportController/invoiceFromDate */
  getInvoiceFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/invoiceFromDate');
  }

  /** GET /api/reportController/invoiceNumber */
  getInvoiceNumber(): Observable<string> {
    return this.http.get<string>('/api/reportController/invoiceNumber');
  }

  /** GET /api/reportController/invoiceToDate */
  getInvoiceToDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/invoiceToDate');
  }

  /** POST /api/reportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/reportController/makeNull', null);
  }

  /** POST /api/reportController/navigateToAdditionalFormReportVerification */
  navigateToAdditionalFormReportVerification(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdditionalFormReportVerification', null);
  }

  /** POST /api/reportController/navigateToAdmissionCategoryWiseAdmission */
  navigateToAdmissionCategoryWiseAdmission(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdmissionCategoryWiseAdmission', null);
  }

  /** POST /api/reportController/navigateToAdmissionCountConsultationWise */
  navigateToAdmissionCountConsultationWise(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdmissionCountConsultationWise', null);
  }

  /** POST /api/reportController/navigateToAdmissionCountPaymentTypeWise */
  navigateToAdmissionCountPaymentTypeWise(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdmissionCountPaymentTypeWise', null);
  }

  /** POST /api/reportController/navigateToAdmissionDischargeReport */
  navigateToAdmissionDischargeReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdmissionDischargeReport', null);
  }

  /** POST /api/reportController/navigateToAdmissionReport */
  navigateToAdmissionReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAdmissionReport', null);
  }

  /** POST /api/reportController/navigateToAfterStockTaking */
  navigateToAfterStockTaking(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAfterStockTaking', null);
  }

  /** POST /api/reportController/navigateToAnnualTestStatistics */
  navigateToAnnualTestStatistics(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAnnualTestStatistics', null);
  }

  /** POST /api/reportController/navigateToAssetAmcExpiryReport */
  navigateToAssetAmcExpiryReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetAmcExpiryReport', null);
  }

  /** POST /api/reportController/navigateToAssetAmcReport */
  navigateToAssetAmcReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetAmcReport', null);
  }

  /** POST /api/reportController/navigateToAssetGrnReport */
  navigateToAssetGrnReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetGrnReport', null);
  }

  /** POST /api/reportController/navigateToAssetRegister */
  navigateToAssetRegister(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetRegister', null);
  }

  /** POST /api/reportController/navigateToAssetTransferReport */
  navigateToAssetTransferReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetTransferReport', null);
  }

  /** POST /api/reportController/navigateToAssetWarentyExpireReport */
  navigateToAssetWarentyExpireReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAssetWarentyExpireReport', null);
  }

  /** POST /api/reportController/navigateToAttendanceReport */
  navigateToAttendanceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToAttendanceReport', null);
  }

  /** POST /api/reportController/navigateToBatchWiseStockReport */
  navigateToBatchWiseStockReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToBatchWiseStockReport', null);
  }

  /** POST /api/reportController/navigateToBeforeStockTaking */
  navigateToBeforeStockTaking(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToBeforeStockTaking', null);
  }

  /** POST /api/reportController/navigateToCCBalanceReport */
  navigateToCCBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCBalanceReport', null);
  }

  /** POST /api/reportController/navigateToCCBillItemListReport */
  navigateToCCBillItemListReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCBillItemListReport', null);
  }

  /** POST /api/reportController/navigateToCCBillWiseDetailReport */
  navigateToCCBillWiseDetailReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCBillWiseDetailReport', null);
  }

  /** POST /api/reportController/navigateToCCBookReport */
  navigateToCCBookReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCBookReport', null);
  }

  /** POST /api/reportController/navigateToCCBookWiseDetail */
  navigateToCCBookWiseDetail(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCBookWiseDetail', null);
  }

  /** POST /api/reportController/navigateToCCCurrentBalanceReport */
  navigateToCCCurrentBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCCurrentBalanceReport', null);
  }

  /** POST /api/reportController/navigateToCCInvestigationListReport */
  navigateToCCInvestigationListReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCInvestigationListReport', null);
  }

  /** POST /api/reportController/navigateToCCReceiptReport */
  navigateToCCReceiptReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCReceiptReport', null);
  }

  /** POST /api/reportController/navigateToCCReportsPrint */
  navigateToCCReportsPrint(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCReportsPrint', null);
  }

  /** POST /api/reportController/navigateToCCRouteAnalysisReport */
  navigateToCCRouteAnalysisReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCRouteAnalysisReport', null);
  }

  /** POST /api/reportController/navigateToCCStatementReport */
  navigateToCCStatementReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCStatementReport', null);
  }

  /** POST /api/reportController/navigateToCCWiseInvoiceListReport */
  navigateToCCWiseInvoiceListReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCWiseInvoiceListReport', null);
  }

  /** POST /api/reportController/navigateToCCWiseSummaryReport */
  navigateToCCWiseSummaryReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCCWiseSummaryReport', null);
  }

  /** POST /api/reportController/navigateToClosingStockReport */
  navigateToClosingStockReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToClosingStockReport', null);
  }

  /** POST /api/reportController/navigateToCollectionCenterStatement */
  navigateToCollectionCenterStatement(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCollectionCenterStatement', null);
  }

  /** POST /api/reportController/navigateToConsumptionDto */
  navigateToConsumptionDto(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToConsumptionDto', null);
  }

  /** POST /api/reportController/navigateToCostOfGoodSoldReports */
  navigateToCostOfGoodSoldReports(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCostOfGoodSoldReports', null);
  }

  /** POST /api/reportController/navigateToCostOfGoodsSold */
  navigateToCostOfGoodsSold(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCostOfGoodsSold', null);
  }

  /** POST /api/reportController/navigateToCourierLabReportsPrint */
  navigateToCourierLabReportsPrint(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToCourierLabReportsPrint', null);
  }

  /** POST /api/reportController/navigateToDashboard */
  navigateToDashboard(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToDashboard', null);
  }

  /** POST /api/reportController/navigateToDepartmentReports */
  navigateToDepartmentReports(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToDepartmentReports', null);
  }

  /** POST /api/reportController/navigateToDiscount */
  navigateToDiscount(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToDiscount', null);
  }

  /** POST /api/reportController/navigateToEPF */
  navigateToEPF(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEPF', null);
  }

  /** POST /api/reportController/navigateToETF */
  navigateToETF(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToETF', null);
  }

  /** POST /api/reportController/navigateToEmployeeAssetIssue */
  navigateToEmployeeAssetIssue(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeAssetIssue', null);
  }

  /** POST /api/reportController/navigateToEmployeeDetails */
  navigateToEmployeeDetails(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeDetails', null);
  }

  /** POST /api/reportController/navigateToEmployeeEndofProbation */
  navigateToEmployeeEndofProbation(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeEndofProbation', null);
  }

  /** POST /api/reportController/navigateToEmployeeToRetired */
  navigateToEmployeeToRetired(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeToRetired', null);
  }

  /** POST /api/reportController/navigateToEmployeeWorkedDayReport */
  navigateToEmployeeWorkedDayReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeWorkedDayReport', null);
  }

  /** POST /api/reportController/navigateToEmployeeWorkedDayReportSalaryCycle */
  navigateToEmployeeWorkedDayReportSalaryCycle(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToEmployeeWorkedDayReportSalaryCycle', null);
  }

  /** POST /api/reportController/navigateToExcessAge */
  navigateToExcessAge(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExcessAge', null);
  }

  /** POST /api/reportController/navigateToExcessAgeCreditCompany */
  navigateToExcessAgeCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExcessAgeCreditCompany', null);
  }

  /** POST /api/reportController/navigateToExcessSearch */
  navigateToExcessSearch(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExcessSearch', null);
  }

  /** POST /api/reportController/navigateToExcessSearchCreditCompany */
  navigateToExcessSearchCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExcessSearchCreditCompany', null);
  }

  /** POST /api/reportController/navigateToExpiryItem */
  navigateToExpiryItem(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExpiryItem', null);
  }

  /** POST /api/reportController/navigateToExternalLaboratoryWorkloadReport */
  navigateToExternalLaboratoryWorkloadReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToExternalLaboratoryWorkloadReport', null);
  }

  /** POST /api/reportController/navigateToFingerAnalysisReportBySalaryCycle */
  navigateToFingerAnalysisReportBySalaryCycle(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFingerAnalysisReportBySalaryCycle', null);
  }

  /** POST /api/reportController/navigateToFingerPrintApprove */
  navigateToFingerPrintApprove(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFingerPrintApprove', null);
  }

  /** POST /api/reportController/navigateToFingerPrintRecordByLogged */
  navigateToFingerPrintRecordByLogged(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFingerPrintRecordByLogged', null);
  }

  /** POST /api/reportController/navigateToFingerPrintRecordByVerified */
  navigateToFingerPrintRecordByVerified(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFingerPrintRecordByVerified', null);
  }

  /** POST /api/reportController/navigateToFingerPrintRecordNoShiftSettled */
  navigateToFingerPrintRecordNoShiftSettled(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFingerPrintRecordNoShiftSettled', null);
  }

  /** POST /api/reportController/navigateToFixedAssetIssue */
  navigateToFixedAssetIssue(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToFixedAssetIssue', null);
  }

  /** POST /api/reportController/navigateToGoodInTransit */
  navigateToGoodInTransit(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToGoodInTransit', null);
  }

  /** POST /api/reportController/navigateToGrn */
  navigateToGrn(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToGrn', null);
  }

  /** POST /api/reportController/navigateToGrnReport */
  navigateToGrnReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToGrnReport', null);
  }

  /** POST /api/reportController/navigateToGrnReturnVarianceReport */
  navigateToGrnReturnVarianceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToGrnReturnVarianceReport', null);
  }

  /** POST /api/reportController/navigateToHeadCountReport */
  navigateToHeadCountReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToHeadCountReport', null);
  }

  /** POST /api/reportController/navigateToIncomeBillCountReport */
  navigateToIncomeBillCountReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToIncomeBillCountReport', null);
  }

  /** POST /api/reportController/navigateToInpatientDirectIssueReport */
  navigateToInpatientDirectIssueReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToInpatientDirectIssueReport', null);
  }

  /** POST /api/reportController/navigateToInvestigationMonthEndDetails */
  navigateToInvestigationMonthEndDetails(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToInvestigationMonthEndDetails', null);
  }

  /** POST /api/reportController/navigateToInvestigationMonthEndSummery */
  navigateToInvestigationMonthEndSummery(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToInvestigationMonthEndSummery', null);
  }

  /** POST /api/reportController/navigateToIpServiceReport */
  navigateToIpServiceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToIpServiceReport', null);
  }

  /** POST /api/reportController/navigateToIpUnsettledInvoices */
  navigateToIpUnsettledInvoices(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToIpUnsettledInvoices', null);
  }

  /** POST /api/reportController/navigateToLabInvetigationWiseReport */
  navigateToLabInvetigationWiseReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLabInvetigationWiseReport', null);
  }

  /** POST /api/reportController/navigateToLabOrganismAntibioticSensitivityReport */
  navigateToLabOrganismAntibioticSensitivityReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLabOrganismAntibioticSensitivityReport', null);
  }

  /** POST /api/reportController/navigateToLabPeakHourStatistics */
  navigateToLabPeakHourStatistics(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLabPeakHourStatistics', null);
  }

  /** POST /api/reportController/navigateToLabRegisterReport */
  navigateToLabRegisterReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLabRegisterReport', null);
  }

  /** POST /api/reportController/navigateToLabReportsTestCount */
  navigateToLabReportsTestCount(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLabReportsTestCount', null);
  }

  /** POST /api/reportController/navigateToLaboratoryWorkloadReport */
  navigateToLaboratoryWorkloadReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLaboratoryWorkloadReport', null);
  }

  /** POST /api/reportController/navigateToLateInAndEarlyOut */
  navigateToLateInAndEarlyOut(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLateInAndEarlyOut', null);
  }

  /** POST /api/reportController/navigateToLateLeaveDetails */
  navigateToLateLeaveDetails(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLateLeaveDetails', null);
  }

  /** POST /api/reportController/navigateToLeaveForm */
  navigateToLeaveForm(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLeaveForm', null);
  }

  /** POST /api/reportController/navigateToLeaveReport */
  navigateToLeaveReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLeaveReport', null);
  }

  /** POST /api/reportController/navigateToLeaveReportSummery */
  navigateToLeaveReportSummery(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLeaveReportSummery', null);
  }

  /** POST /api/reportController/navigateToLeaveSummeryReport */
  navigateToLeaveSummeryReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToLeaveSummeryReport', null);
  }

  /** POST /api/reportController/navigateToManagementAdmissionCountReport */
  navigateToManagementAdmissionCountReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToManagementAdmissionCountReport', null);
  }

  /** POST /api/reportController/navigateToManagementHospitalCensusReport */
  navigateToManagementHospitalCensusReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToManagementHospitalCensusReport', null);
  }

  /** POST /api/reportController/navigateToMonthEndEmployeeNoPayReportByMinutes */
  navigateToMonthEndEmployeeNoPayReportByMinutes(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToMonthEndEmployeeNoPayReportByMinutes', null);
  }

  /** POST /api/reportController/navigateToMonthEndEmployeeSummery */
  navigateToMonthEndEmployeeSummery(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToMonthEndEmployeeSummery', null);
  }

  /** POST /api/reportController/navigateToMonthendEmployeeWorkingTimeAndOvertime */
  navigateToMonthendEmployeeWorkingTimeAndOvertime(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToMonthendEmployeeWorkingTimeAndOvertime', null);
  }

  /** POST /api/reportController/navigateToNopayandSalaryAllowanceReport */
  navigateToNopayandSalaryAllowanceReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToNopayandSalaryAllowanceReport', null);
  }

  /** POST /api/reportController/navigateToOnlineFormStatus */
  navigateToOnlineFormStatus(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToOnlineFormStatus', null);
  }

  /** POST /api/reportController/navigateToOpdWeeklyReport */
  navigateToOpdWeeklyReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToOpdWeeklyReport', null);
  }

  /** POST /api/reportController/navigateToOtRoomWiseSergeryCount */
  navigateToOtRoomWiseSergeryCount(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToOtRoomWiseSergeryCount', null);
  }

  /** POST /api/reportController/navigateToOutsidePayment */
  navigateToOutsidePayment(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToOutsidePayment', null);
  }

  /** POST /api/reportController/navigateToPatientJourney */
  navigateToPatientJourney(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToPatientJourney', null);
  }

  /** POST /api/reportController/navigateToPoStatusReport */
  navigateToPoStatusReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToPoStatusReport', null);
  }

  /** POST /api/reportController/navigateToPrescriptionSummaryReport */
  navigateToPrescriptionSummaryReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToPrescriptionSummaryReport', null);
  }

  /** POST /api/reportController/navigateToROOMOCCUPANCY */
  navigateToROOMOCCUPANCY(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToROOMOCCUPANCY', null);
  }

  /** POST /api/reportController/navigateToReferringDoctorWiseRevenueDto */
  navigateToReferringDoctorWiseRevenueDto(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToReferringDoctorWiseRevenueDto', null);
  }

  /** POST /api/reportController/navigateToRoomChange */
  navigateToRoomChange(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToRoomChange', null);
  }

  /** POST /api/reportController/navigateToRoomOccupancyReport */
  navigateToRoomOccupancyReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToRoomOccupancyReport', null);
  }

  /** POST /api/reportController/navigateToRosterTimeAndVerifyTime */
  navigateToRosterTimeAndVerifyTime(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToRosterTimeAndVerifyTime', null);
  }

  /** POST /api/reportController/navigateToSampleCarrierReport */
  navigateToSampleCarrierReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSampleCarrierReport', null);
  }

  /** POST /api/reportController/navigateToSlowFastNoneMovement */
  navigateToSlowFastNoneMovement(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSlowFastNoneMovement', null);
  }

  /** POST /api/reportController/navigateToSpecialityDoctorWiseIncome */
  navigateToSpecialityDoctorWiseIncome(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSpecialityDoctorWiseIncome', null);
  }

  /** POST /api/reportController/navigateToSpecialityWiseDemograhicData */
  navigateToSpecialityWiseDemograhicData(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSpecialityWiseDemograhicData', null);
  }

  /** POST /api/reportController/navigateToStaffPayrollAccountant */
  navigateToStaffPayrollAccountant(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStaffPayrollAccountant', null);
  }

  /** POST /api/reportController/navigateToStaffSalaryBankWise */
  navigateToStaffSalaryBankWise(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStaffSalaryBankWise', null);
  }

  /** POST /api/reportController/navigateToStaffShiftDetailsByStaff */
  navigateToStaffShiftDetailsByStaff(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStaffShiftDetailsByStaff', null);
  }

  /** POST /api/reportController/navigateToStaffShiftReport */
  navigateToStaffShiftReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStaffShiftReport', null);
  }

  /** POST /api/reportController/navigateToStockLedger */
  navigateToStockLedger(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStockLedger', null);
  }

  /** POST /api/reportController/navigateToStockLedgerDto */
  navigateToStockLedgerDto(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStockLedgerDto', null);
  }

  /** POST /api/reportController/navigateToStockTransferReport */
  navigateToStockTransferReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToStockTransferReport', null);
  }

  /** POST /api/reportController/navigateToSugeryStatus */
  navigateToSugeryStatus(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSugeryStatus', null);
  }

  /** POST /api/reportController/navigateToSurgeryCountDoctorWise */
  navigateToSurgeryCountDoctorWise(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSurgeryCountDoctorWise', null);
  }

  /** POST /api/reportController/navigateToSurgeryCountTypeWise */
  navigateToSurgeryCountTypeWise(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSurgeryCountTypeWise', null);
  }

  /** POST /api/reportController/navigateToSurgeryWiseCount */
  navigateToSurgeryWiseCount(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToSurgeryWiseCount', null);
  }

  /** POST /api/reportController/navigateToTestWiseCountReport */
  navigateToTestWiseCountReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToTestWiseCountReport', null);
  }

  /** POST /api/reportController/navigateToTestWiseCountReports */
  navigateToTestWiseCountReports(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToTestWiseCountReports', null);
  }

  /** POST /api/reportController/navigateToTurnAroundTimeDetails */
  navigateToTurnAroundTimeDetails(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToTurnAroundTimeDetails', null);
  }

  /** POST /api/reportController/navigateToTurnAroundTimeHourly */
  navigateToTurnAroundTimeHourly(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToTurnAroundTimeHourly', null);
  }

  /** POST /api/reportController/navigateToVerifiedReport */
  navigateToVerifiedReport(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToVerifiedReport', null);
  }

  /** POST /api/reportController/navigateToconsumption */
  navigateToconsumption(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigateToconsumption', null);
  }

  /** POST /api/reportController/navigatetoOPDLabReportByMenu */
  navigatetoOPDLabReportByMenu(): Observable<void> {
    return this.http.post<void>('/api/reportController/navigatetoOPDLabReportByMenu', null);
  }

  /** GET /api/reportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/netTotal');
  }

  /** GET /api/reportController/patientInvestigationStatus */
  getPatientInvestigationStatus(): Observable<PatientInvestigationStatus> {
    return this.http.get<PatientInvestigationStatus>('/api/reportController/patientInvestigationStatus');
  }

  /** GET /api/reportController/patientJourneyRows */
  getPatientJourneyRows(): Observable<ReportControllerPatientJourneyRowsView[]> {
    return this.http.get<ReportControllerPatientJourneyRowsView[]>('/api/reportController/patientJourneyRows');
  }

  /** GET /api/reportController/phn */
  getPhn(): Observable<string> {
    return this.http.get<string>('/api/reportController/phn');
  }

  /** GET /api/reportController/prescriptionSummaryReportRows */
  getPrescriptionSummaryReportRows(): Observable<ReportControllerPrescriptionSummaryReportRowsView[]> {
    return this.http.get<ReportControllerPrescriptionSummaryReportRowsView[]>('/api/reportController/prescriptionSummaryReportRows');
  }

  /** GET /api/reportController/priorityType */
  getPriorityType(): Observable<string> {
    return this.http.get<string>('/api/reportController/priorityType');
  }

  /** POST /api/reportController/processCurrentCollectionCenterBalance */
  processCurrentCollectionCenterBalance(): Observable<void> {
    return this.http.post<void>('/api/reportController/processCurrentCollectionCenterBalance', null);
  }

  /** POST /api/reportController/processIncomeBillCounts */
  processIncomeBillCounts(): Observable<void> {
    return this.http.post<void>('/api/reportController/processIncomeBillCounts', null);
  }

  /** GET /api/reportController/reportList */
  getReportList(): Observable<ReportControllerReportListView[]> {
    return this.http.get<ReportControllerReportListView[]>('/api/reportController/reportList');
  }

  /** GET /api/reportController/reportOpdServiceCount */
  getReportOpdServiceCount(): Observable<ReportControllerReportOpdServiceCountView[]> {
    return this.http.get<ReportControllerReportOpdServiceCountView[]>('/api/reportController/reportOpdServiceCount');
  }

  /** GET /api/reportController/reportTemplateFileIndexName */
  getReportTemplateFileIndexName(): Observable<string> {
    return this.http.get<string>('/api/reportController/reportTemplateFileIndexName');
  }

  /** GET /api/reportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/reportController/reportType');
  }

  /** GET /api/reportController/selectedVoucherStatusOnDebtorSettlement */
  getSelectedVoucherStatusOnDebtorSettlement(): Observable<string> {
    return this.http.get<string>('/api/reportController/selectedVoucherStatusOnDebtorSettlement');
  }

  /** GET /api/reportController/serviceAddedFromDate */
  getServiceAddedFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/serviceAddedFromDate');
  }

  /** GET /api/reportController/serviceAddedToDate */
  getServiceAddedToDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/serviceAddedToDate');
  }

  /** GET /api/reportController/serviceGroup */
  getServiceGroup(): Observable<string> {
    return this.http.get<string>('/api/reportController/serviceGroup');
  }

  /** GET /api/reportController/showPaymentData */
  getShowPaymentData(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportController/showPaymentData');
  }

  /** GET /api/reportController/siteIds */
  getSiteIds(): Observable<string[]> {
    return this.http.get<string[]>('/api/reportController/siteIds');
  }

  /** GET /api/reportController/staffFeeTotal */
  getStaffFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/staffFeeTotal');
  }

  /** GET /api/reportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportController/toDate');
  }

  /** GET /api/reportController/totalAdditionalFee */
  getTotalAdditionalFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalAdditionalFee');
  }

  /** GET /api/reportController/totalAverage */
  getTotalAverage(): Observable<string> {
    return this.http.get<string>('/api/reportController/totalAverage');
  }

  /** GET /api/reportController/totalCCFee */
  getTotalCCFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalCCFee');
  }

  /** GET /api/reportController/totalCount */
  getTotalCount(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalCount');
  }

  /** GET /api/reportController/totalDiscount */
  getTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalDiscount');
  }

  /** GET /api/reportController/totalHosFee */
  getTotalHosFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalHosFee');
  }

  /** GET /api/reportController/totalInvoiceAmount */
  getTotalInvoiceAmount(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalInvoiceAmount');
  }

  /** GET /api/reportController/totalNetHosFee */
  getTotalNetHosFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalNetHosFee');
  }

  /** GET /api/reportController/totalNetTotal */
  getTotalNetTotal(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalNetTotal');
  }

  /** GET /api/reportController/totalProFee */
  getTotalProFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalProFee');
  }

  /** GET /api/reportController/totalProfitMargin */
  getTotalProfitMargin(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalProfitMargin');
  }

  /** GET /api/reportController/totalReagentFee */
  getTotalReagentFee(): Observable<number> {
    return this.http.get<number>('/api/reportController/totalReagentFee');
  }

  /** GET /api/reportController/type */
  getType(): Observable<string> {
    return this.http.get<string>('/api/reportController/type');
  }

  /** GET /api/reportController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/reportController/visitType');
  }

  /** GET /api/reportController/voucherStatusOnDebtorSettlement */
  getVoucherStatusOnDebtorSettlement(): Observable<string[]> {
    return this.http.get<string[]>('/api/reportController/voucherStatusOnDebtorSettlement');
  }
}
