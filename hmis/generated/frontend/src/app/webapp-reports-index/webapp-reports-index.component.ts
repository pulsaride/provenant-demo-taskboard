import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CardPaymentReportControllerApi } from '../api/card-payment-report-controller.api';
import { ConsolidatedIncomeReportControllerApi } from '../api/consolidated-income-report-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { QuickBookReportControllerApi } from '../api/quick-book-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-webapp-reports-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="p-1 w-100">
          <div class="row">
            <div class="col-md-2">
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetRegister()" [disabled]="submitting()">1. Asset Register</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPoStatusReport()" [disabled]="submitting()">2. PO Status Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeAssetIssue()" [disabled]="submitting()">3. Employee Asset Issue</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFixedAssetIssue()" [disabled]="submitting()">4. Fixed Asset Issue</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetWarentyExpireReport()" [disabled]="submitting()">5. Asset Warranty Expire Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetGrnReport()" [disabled]="submitting()">6. Asset GRN Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetTransferReport()" [disabled]="submitting()">7. Asset Transfer Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetAmcExpiryReport()" [disabled]="submitting()">9. Asset AMC Expiry</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetAmcReport()" [disabled]="submitting()">11. AMC</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToTotalCashierSummary()" [disabled]="submitting()">Total Cashier Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToAllCashierSummary()" [disabled]="submitting()">1. All Cashier Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToCashierSummary()" [disabled]="submitting()">2. Cashier Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToCashierDetails()" [disabled]="submitting()">3. Cashier Details</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListAllDrawers()" [disabled]="submitting()">4. All Drawers</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAllCashierHandovers()" [disabled]="submitting()">5. Shifts</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToHandoverStatusReport()" [disabled]="submitting()">6. Handovers</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToShiftEndCash()" [disabled]="submitting()">7. Shift End Cash</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToActiveShiftsReport()" [disabled]="submitting()">8. Active Shifts</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIouConversionBillReport()" [disabled]="submitting()">9. IOU Conversion Bills</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIouConversionPaymentReport()" [disabled]="submitting()">10. IOU Conversion Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFundTransferReport()" [disabled]="submitting()">11. Float Transfer Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToShiftStartAndEnd()" [disabled]="submitting()">12. Shift End Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCourierLabReportsPrint()" [disabled]="submitting()">Courier Lab Reports Print</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCReportsPrint()" [disabled]="submitting()">1. Collection Center Reports Print</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCCurrentBalanceReport()" [disabled]="submitting()">2. Collection Center Current Balance</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBalanceReport()" [disabled]="submitting()">2. Collection Center Balance</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCReceiptReport()" [disabled]="submitting()">3. Collection Center Receipt</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBillWiseDetailReport()" [disabled]="submitting()">4. Collection Center Bill Wise Detail</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCWiseInvoiceListReport()" [disabled]="submitting()">5. Collection Center Wise Invoice List</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCStatementReport()" [disabled]="submitting()">6. Collection Center Statement</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCWiseSummaryReport()" [disabled]="submitting()">7. Collection Center Wise Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTestWiseCountReport()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
              <button type="button" (click)="makeNull()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCRouteAnalysisReport()" [disabled]="submitting()">9. Route Analysis</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBookReport()" [disabled]="submitting()">10. Collction Centre Book</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBookWiseDetail()" [disabled]="submitting()">11. Collction Centre Book Wise Detail</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCInvestigationListReport()" [disabled]="submitting()">12. Collction Centre Investigation List</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBillItemListReport()" [disabled]="submitting()">12. Collction Centre Bill Item List</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDashboard()" [disabled]="submitting()">Dashboard</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDailyReturn()" [disabled]="submitting()">Daily return</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToConsolidatedIncomeReport()" [disabled]="submitting()">Consolidated Income Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeNull()" [disabled]="submitting()">4. Service Category Wise Bill Details</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDiscount()" [disabled]="submitting()">6. Discount</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOutsidePayment()" [disabled]="submitting()">7. Outside Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCreditInvoiceDispatch()" [disabled]="submitting()">15. Credit Invoice Dispatch</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToWhtReport()" [disabled]="submitting()">17. WHT</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToStaffWelfareBills()" [disabled]="submitting()">21. Staff Welfare</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPackageReport()" [disabled]="submitting()">23. Package Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToDepartmentRevenueReport()" [disabled]="submitting()">27. Department Revenue</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPaymentSettlement()" [disabled]="submitting()">28. Payment Settlement</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCardPaymentReport()" [disabled]="submitting()">Card Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueSearch()" [disabled]="submitting()">29. Due Search</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueSearchCreditCompany()" [disabled]="submitting()">30. Due Search (Credit Company)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAge()" [disabled]="submitting()">31. Due Age</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAgeCreditCompany()" [disabled]="submitting()">32. Due Age (Credit Company)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAgeDetail()" [disabled]="submitting()">33. Due Age Detail</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessSearchCreditCompany()" [disabled]="submitting()">34. Excess Search (Credit Company)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessAgeCreditCompany()" [disabled]="submitting()">35. Excess Age (Credit Company)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessSearch()" [disabled]="submitting()">36. Excess Search</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessAge()" [disabled]="submitting()">37. Excess Age</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalFees()" [disabled]="submitting()">Professional Fees</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalFeePayments()" [disabled]="submitting()">Professional Fee Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalPayments()" [disabled]="submitting()">Professional Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDepartmentReports()" [disabled]="submitting()">1. Department Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeDetails()" [disabled]="submitting()">2. Employee Detail</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeToRetired()" [disabled]="submitting()">3. Employee To Retired Details</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeEndofProbation()" [disabled]="submitting()">4. Employee End of Probation</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAttendanceReport()" [disabled]="submitting()">1. Attandance Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLateInAndEarlyOut()" [disabled]="submitting()">2. Late In and Early Out</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffShiftDetailsByStaff()" [disabled]="submitting()">3. Staff Shift Detail By Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToVerifiedReport()" [disabled]="submitting()">4. Verified Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordByLogged()" [disabled]="submitting()">1. Fingerprint Record by Logged</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordByVerified()" [disabled]="submitting()">2. Fingerprint Record by Verified</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordNoShiftSettled()" [disabled]="submitting()">3. Fingerprint Record by No Shift Settled</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintApprove()" [disabled]="submitting()">4. Fingerprint Approve</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveForm()" [disabled]="submitting()">1. Leave Form</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdditionalFormReportVerification()" [disabled]="submitting()">2. Additinal Form Report Verification</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOnlineFormStatus()" [disabled]="submitting()">3. Online Form Status</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveReport()" [disabled]="submitting()">1. Leave Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveReportSummery()" [disabled]="submitting()">2. Leave Report Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLateLeaveDetails()" [disabled]="submitting()">3. Late Leave(Detail)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveSummeryReport()" [disabled]="submitting()">4.Leave Summary Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffShiftReport()" [disabled]="submitting()">1. Staff Shift Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRosterTimeAndVerifyTime()" [disabled]="submitting()">3. Roaster Table and Verify Time Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToHeadCountReport()" [disabled]="submitting()">1. Head Count</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeWorkedDayReport()" [disabled]="submitting()">2. Employee Worked Day Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeWorkedDayReportSalaryCycle()" [disabled]="submitting()">3. Employee Worked Day Report(Salary Cycle)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthendEmployeeWorkingTimeAndOvertime()" [disabled]="submitting()">4. Month End Employee Working Time + Over Time Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthEndEmployeeNoPayReportByMinutes()" [disabled]="submitting()">5. Month End Employee(No Pay) Report-By Minute</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthEndEmployeeSummery()" [disabled]="submitting()">6. Month End Employee Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerAnalysisReportBySalaryCycle()" [disabled]="submitting()">7. Finger Analysis Report by Salary Cycle</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionDischargeReport()" [disabled]="submitting()">1. Admission and Discharge</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIpUnsettledInvoices()" [disabled]="submitting()">2. IP Unsettled Invoices</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRoomChange()" [disabled]="submitting()">3. Room Change</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCategoryWiseAdmission()" [disabled]="submitting()">4. Admission Category Wise Admission</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIpServiceReport()" [disabled]="submitting()">5. Service Reports</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionReport()" [disabled]="submitting()">6. Admission Reports</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToClosingStockReport()" [disabled]="submitting()">1. Closing Stock</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToconsumption()" [disabled]="submitting()">2. Consumption (Legacy)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToConsumptionDto()" [disabled]="submitting()">2. Consumption</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockTransferReport()" [disabled]="submitting()">3. Stock Transfers</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInpatientDirectIssueReport()" [disabled]="submitting()">3.1 Inpatient Direct Issue</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCostOfGoodsSold()" [disabled]="submitting()">4. Cost Of Good Sold</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGoodInTransit()" [disabled]="submitting()">5. Good in Transit</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrnReport()" [disabled]="submitting()">6. GRN Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToBatchWiseStockReport()" [disabled]="submitting()">7. Batch Wise Stock</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSlowFastNoneMovement()" [disabled]="submitting()">8. Slow/Fast/None Movement Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrn()" [disabled]="submitting()">9. GRN</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToBeforeStockTaking()" [disabled]="submitting()">10. Before Stock Taking</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAfterStockTaking()" [disabled]="submitting()">11. After Stock Taking</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockLedgerDto()" [disabled]="submitting()">12. Stock Ledger</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockLedger()" [disabled]="submitting()">12. Stock Leger (Legacy)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExpiryItem()" [disabled]="submitting()">13. Expiry Item Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrnReturnVarianceReport()" [disabled]="submitting()">14. GRN Return Variance Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabReportsTestCount()" [disabled]="submitting()">Test Count Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTestWiseCountReports()" [disabled]="submitting()">Test Wise Count</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabBillItemList()" [disabled]="submitting()">Lab Bill Item List</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTurnAroundTimeDetails()" [disabled]="submitting()">Turn Around Time Details</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTurnAroundTimeHourly()" [disabled]="submitting()">Turn Around Time(Hourly)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabPeakHourStatistics()" [disabled]="submitting()">Peak Hour Statistics</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSampleCarrierReport()" [disabled]="submitting()">Sample Carrier</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabOrganismAntibioticSensitivityReport()" [disabled]="submitting()">Organism Antibiotic Sensitivity</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabInvetigationWiseReport()" [disabled]="submitting()">Investigation Wise Research</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAnnualTestStatistics()" [disabled]="submitting()">Annual Test Statistics</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExternalLaboratoryWorkloadReport()" [disabled]="submitting()">External Laboratory Workload</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLaboratoryWorkloadReport()" [disabled]="submitting()">Laboratory Workload</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInvestigationMonthEndSummery()" [disabled]="submitting()">Investigation Month End Summary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInvestigationMonthEndDetails()" [disabled]="submitting()">Investigation Month End Details</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabRegisterReport()" [disabled]="submitting()">Lab Register</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCollectionCenterStatement()" [disabled]="submitting()">Collection center statement</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRoomOccupancyReport()" [disabled]="submitting()">1. Room Occupancy</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSugeryStatus()" [disabled]="submitting()">3. Surgery Status</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToManagementAdmissionCountReport()" [disabled]="submitting()">7. Referring Doctor Wise Revenue</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToReferringDoctorWiseRevenueDto()" [disabled]="submitting()">7a. Referring Doctor Wise Revenue (DTO - Fast)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOtRoomWiseSergeryCount()" [disabled]="submitting()">8. OT Room Wise Surgery Count</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryWiseCount()" [disabled]="submitting()">9. Surgery Count(Surgery Wise)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryCountDoctorWise()" [disabled]="submitting()">10. Surgery Count(Doctor Wise)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryCountTypeWise()" [disabled]="submitting()">11. Surgery Count(Type)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCountConsultationWise()" [disabled]="submitting()">12. Admission Count(Consultant Wise)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCountPaymentTypeWise()" [disabled]="submitting()">13. Admission Count(Payment Type Wise)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToManagementHospitalCensusReport()" [disabled]="submitting()">14. Hospital Census</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToROOMOCCUPANCY()" [disabled]="submitting()">15. ROOM OCCUPANCY</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOpdWeeklyReport()" [disabled]="submitting()">16. OPD Weekly Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSpecialityDoctorWiseIncome()" [disabled]="submitting()">17. Speciality/Doctor Wise Income Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDailyReturnImportForQbReport()" [disabled]="submitting()">1. QB Import Reports</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffPayrollAccountant()" [disabled]="submitting()">3. Staff Payroll(Accountant)</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToNopayandSalaryAllowanceReport()" [disabled]="submitting()">7. No Pay and Salary Allowance Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffSalaryBankWise()" [disabled]="submitting()">9. Staff Salary Bank Wise</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEPF()" [disabled]="submitting()">16. EPF</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToETF()" [disabled]="submitting()">17. ETF</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPatientJourney()" [disabled]="submitting()">1. Patient Journey</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSpecialityWiseDemograhicData()" [disabled]="submitting()">3. Speciality Wise Demographic Data</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetRegister()" [disabled]="submitting()">1. Asset Register</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPoStatusReport()" [disabled]="submitting()">2. PO Status Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeAssetIssue()" [disabled]="submitting()">3. Employee Asset Issue</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFixedAssetIssue()" [disabled]="submitting()">4. Fixed Asset Issue</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetWarentyExpireReport()" [disabled]="submitting()">5. Asset Warranty Expire Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetGrnReport()" [disabled]="submitting()">6. Asset GRN Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetTransferReport()" [disabled]="submitting()">7. Asset Transfer Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetAmcExpiryReport()" [disabled]="submitting()">9. Asset AMC Expiry</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAssetAmcReport()" [disabled]="submitting()">11. AMC</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToTotalCashierSummary()" [disabled]="submitting()">Total Cashier Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToAllCashierSummary()" [disabled]="submitting()">1. All Cashier Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToCashierSummary()" [disabled]="submitting()">2. Cashier Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToCashierDetails()" [disabled]="submitting()">3. Cashier Details</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListAllDrawers()" [disabled]="submitting()">4. All Drawers</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAllCashierHandovers()" [disabled]="submitting()">5. Shifts</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToHandoverStatusReport()" [disabled]="submitting()">6. Handovers</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToShiftEndCash()" [disabled]="submitting()">7. Shift End Cash</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToActiveShiftsReport()" [disabled]="submitting()">8. Active Shifts</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIouConversionBillReport()" [disabled]="submitting()">9. IOU Conversion Bills</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIouConversionPaymentReport()" [disabled]="submitting()">10. IOU Conversion Payments</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFundTransferReport()" [disabled]="submitting()">11. Float Transfer Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToShiftStartAndEnd()" [disabled]="submitting()">12. Shift End Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCourierLabReportsPrint()" [disabled]="submitting()">Courier Lab Reports Print</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCReportsPrint()" [disabled]="submitting()">1. Collection Center Reports Print</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCCurrentBalanceReport()" [disabled]="submitting()">2. Collection Center Current Balance</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBalanceReport()" [disabled]="submitting()">2. Collection Center Balance</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCReceiptReport()" [disabled]="submitting()">3. Collection Center Receipt</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBillWiseDetailReport()" [disabled]="submitting()">4. Collection Center Bill Wise Detail</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCWiseInvoiceListReport()" [disabled]="submitting()">5. Collection Center Wise Invoice List</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCStatementReport()" [disabled]="submitting()">6. Collection Center Statement</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCWiseSummaryReport()" [disabled]="submitting()">7. Collection Center Wise Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTestWiseCountReport()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
              <button type="button" (click)="makeNull()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCRouteAnalysisReport()" [disabled]="submitting()">9. Route Analysis</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBookReport()" [disabled]="submitting()">10. Collction Centre Book</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBookWiseDetail()" [disabled]="submitting()">11. Collction Centre Book Wise Detail</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCInvestigationListReport()" [disabled]="submitting()">12. Collction Centre Investigation List</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCCBillItemListReport()" [disabled]="submitting()">12. Collction Centre Bill Item List</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDashboard()" [disabled]="submitting()">Dashboard</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDailyReturn()" [disabled]="submitting()">Daily return</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToConsolidatedIncomeReport()" [disabled]="submitting()">Consolidated Income Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeNull()" [disabled]="submitting()">4. Service Category Wise Bill Details</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDiscount()" [disabled]="submitting()">6. Discount</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOutsidePayment()" [disabled]="submitting()">7. Outside Payments</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCreditInvoiceDispatch()" [disabled]="submitting()">15. Credit Invoice Dispatch</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToWhtReport()" [disabled]="submitting()">17. WHT</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToStaffWelfareBills()" [disabled]="submitting()">21. Staff Welfare</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPackageReport()" [disabled]="submitting()">23. Package Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigatToDepartmentRevenueReport()" [disabled]="submitting()">27. Department Revenue</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPaymentSettlement()" [disabled]="submitting()">28. Payment Settlement</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCardPaymentReport()" [disabled]="submitting()">Card Payments</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueSearch()" [disabled]="submitting()">29. Due Search</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueSearchCreditCompany()" [disabled]="submitting()">30. Due Search (Credit Company)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAge()" [disabled]="submitting()">31. Due Age</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAgeCreditCompany()" [disabled]="submitting()">32. Due Age (Credit Company)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDueAgeDetail()" [disabled]="submitting()">33. Due Age Detail</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessSearchCreditCompany()" [disabled]="submitting()">34. Excess Search (Credit Company)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessAgeCreditCompany()" [disabled]="submitting()">35. Excess Age (Credit Company)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessSearch()" [disabled]="submitting()">36. Excess Search</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExcessAge()" [disabled]="submitting()">37. Excess Age</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalFees()" [disabled]="submitting()">Professional Fees</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalFeePayments()" [disabled]="submitting()">Professional Fee Payments</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToProfessionalPayments()" [disabled]="submitting()">Professional Payments</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDepartmentReports()" [disabled]="submitting()">1. Department Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeDetails()" [disabled]="submitting()">2. Employee Detail</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeToRetired()" [disabled]="submitting()">3. Employee To Retired Details</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeEndofProbation()" [disabled]="submitting()">4. Employee End of Probation</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAttendanceReport()" [disabled]="submitting()">1. Attandance Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLateInAndEarlyOut()" [disabled]="submitting()">2. Late In and Early Out</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffShiftDetailsByStaff()" [disabled]="submitting()">3. Staff Shift Detail By Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToVerifiedReport()" [disabled]="submitting()">4. Verified Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordByLogged()" [disabled]="submitting()">1. Fingerprint Record by Logged</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordByVerified()" [disabled]="submitting()">2. Fingerprint Record by Verified</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintRecordNoShiftSettled()" [disabled]="submitting()">3. Fingerprint Record by No Shift Settled</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerPrintApprove()" [disabled]="submitting()">4. Fingerprint Approve</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveForm()" [disabled]="submitting()">1. Leave Form</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdditionalFormReportVerification()" [disabled]="submitting()">2. Additinal Form Report Verification</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOnlineFormStatus()" [disabled]="submitting()">3. Online Form Status</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveReport()" [disabled]="submitting()">1. Leave Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveReportSummery()" [disabled]="submitting()">2. Leave Report Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLateLeaveDetails()" [disabled]="submitting()">3. Late Leave(Detail)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLeaveSummeryReport()" [disabled]="submitting()">4.Leave Summary Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffShiftReport()" [disabled]="submitting()">1. Staff Shift Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRosterTimeAndVerifyTime()" [disabled]="submitting()">3. Roaster Table and Verify Time Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToHeadCountReport()" [disabled]="submitting()">1. Head Count</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeWorkedDayReport()" [disabled]="submitting()">2. Employee Worked Day Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEmployeeWorkedDayReportSalaryCycle()" [disabled]="submitting()">3. Employee Worked Day Report(Salary Cycle)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthendEmployeeWorkingTimeAndOvertime()" [disabled]="submitting()">4. Month End Employee Working Time + Over Time Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthEndEmployeeNoPayReportByMinutes()" [disabled]="submitting()">5. Month End Employee(No Pay) Report-By Minute</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMonthEndEmployeeSummery()" [disabled]="submitting()">6. Month End Employee Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToFingerAnalysisReportBySalaryCycle()" [disabled]="submitting()">7. Finger Analysis Report by Salary Cycle</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionDischargeReport()" [disabled]="submitting()">1. Admission and Discharge</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIpUnsettledInvoices()" [disabled]="submitting()">2. IP Unsettled Invoices</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRoomChange()" [disabled]="submitting()">3. Room Change</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCategoryWiseAdmission()" [disabled]="submitting()">4. Admission Category Wise Admission</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToIpServiceReport()" [disabled]="submitting()">5. Service Reports</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionReport()" [disabled]="submitting()">6. Admission Reports</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToClosingStockReport()" [disabled]="submitting()">1. Closing Stock</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToconsumption()" [disabled]="submitting()">2. Consumption (Legacy)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToConsumptionDto()" [disabled]="submitting()">2. Consumption</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockTransferReport()" [disabled]="submitting()">3. Stock Transfers</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInpatientDirectIssueReport()" [disabled]="submitting()">3.1 Inpatient Direct Issue</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCostOfGoodsSold()" [disabled]="submitting()">4. Cost Of Good Sold</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGoodInTransit()" [disabled]="submitting()">5. Good in Transit</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrnReport()" [disabled]="submitting()">6. GRN Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToBatchWiseStockReport()" [disabled]="submitting()">7. Batch Wise Stock</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSlowFastNoneMovement()" [disabled]="submitting()">8. Slow/Fast/None Movement Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrn()" [disabled]="submitting()">9. GRN</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToBeforeStockTaking()" [disabled]="submitting()">10. Before Stock Taking</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAfterStockTaking()" [disabled]="submitting()">11. After Stock Taking</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockLedgerDto()" [disabled]="submitting()">12. Stock Ledger</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStockLedger()" [disabled]="submitting()">12. Stock Leger (Legacy)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExpiryItem()" [disabled]="submitting()">13. Expiry Item Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToGrnReturnVarianceReport()" [disabled]="submitting()">14. GRN Return Variance Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabReportsTestCount()" [disabled]="submitting()">Test Count Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTestWiseCountReports()" [disabled]="submitting()">Test Wise Count</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabBillItemList()" [disabled]="submitting()">Lab Bill Item List</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTurnAroundTimeDetails()" [disabled]="submitting()">Turn Around Time Details</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTurnAroundTimeHourly()" [disabled]="submitting()">Turn Around Time(Hourly)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabPeakHourStatistics()" [disabled]="submitting()">Peak Hour Statistics</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSampleCarrierReport()" [disabled]="submitting()">Sample Carrier</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabOrganismAntibioticSensitivityReport()" [disabled]="submitting()">Organism Antibiotic Sensitivity</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabInvetigationWiseReport()" [disabled]="submitting()">Investigation Wise Research</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAnnualTestStatistics()" [disabled]="submitting()">Annual Test Statistics</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToExternalLaboratoryWorkloadReport()" [disabled]="submitting()">External Laboratory Workload</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLaboratoryWorkloadReport()" [disabled]="submitting()">Laboratory Workload</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInvestigationMonthEndSummery()" [disabled]="submitting()">Investigation Month End Summary</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInvestigationMonthEndDetails()" [disabled]="submitting()">Investigation Month End Details</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToLabRegisterReport()" [disabled]="submitting()">Lab Register</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCollectionCenterStatement()" [disabled]="submitting()">Collection center statement</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToRoomOccupancyReport()" [disabled]="submitting()">1. Room Occupancy</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSugeryStatus()" [disabled]="submitting()">3. Surgery Status</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToManagementAdmissionCountReport()" [disabled]="submitting()">7. Referring Doctor Wise Revenue</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToReferringDoctorWiseRevenueDto()" [disabled]="submitting()">7a. Referring Doctor Wise Revenue (DTO - Fast)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOtRoomWiseSergeryCount()" [disabled]="submitting()">8. OT Room Wise Surgery Count</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryWiseCount()" [disabled]="submitting()">9. Surgery Count(Surgery Wise)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryCountDoctorWise()" [disabled]="submitting()">10. Surgery Count(Doctor Wise)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSurgeryCountTypeWise()" [disabled]="submitting()">11. Surgery Count(Type)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCountConsultationWise()" [disabled]="submitting()">12. Admission Count(Consultant Wise)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToAdmissionCountPaymentTypeWise()" [disabled]="submitting()">13. Admission Count(Payment Type Wise)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToManagementHospitalCensusReport()" [disabled]="submitting()">14. Hospital Census</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToROOMOCCUPANCY()" [disabled]="submitting()">15. ROOM OCCUPANCY</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToOpdWeeklyReport()" [disabled]="submitting()">16. OPD Weekly Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSpecialityDoctorWiseIncome()" [disabled]="submitting()">17. Speciality/Doctor Wise Income Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToDailyReturnImportForQbReport()" [disabled]="submitting()">1. QB Import Reports</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffPayrollAccountant()" [disabled]="submitting()">3. Staff Payroll(Accountant)</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToNopayandSalaryAllowanceReport()" [disabled]="submitting()">7. No Pay and Salary Allowance Report</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToStaffSalaryBankWise()" [disabled]="submitting()">9. Staff Salary Bank Wise</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToEPF()" [disabled]="submitting()">16. EPF</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToETF()" [disabled]="submitting()">17. ETF</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPatientJourney()" [disabled]="submitting()">1. Patient Journey</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToSpecialityWiseDemograhicData()" [disabled]="submitting()">3. Speciality Wise Demographic Data</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            </div>
            <div class="col-md-10"></div>
          </div>
        </div>
      }
      <button type="button" routerLink="/all-department-sale-report">all-department-sale-report</button>
      <button type="button" routerLink="/all-users-drawer-history">all-users-drawer-history</button>
      <button type="button" routerLink="/bill-wise-item-movement-report">bill-wise-item-movement-report</button>
      <button type="button" routerLink="/bills-by-item-category">bills-by-item-category</button>
      <button type="button" routerLink="/collection-center-wise-income">collection-center-wise-income</button>
      <button type="button" routerLink="/daily-return-dto">daily-return-dto</button>
      <button type="button" routerLink="/debtor-balance-report">debtor-balance-report</button>
      <button type="button" routerLink="/debtor-settlement">debtor-settlement</button>
      <button type="button" routerLink="/drawer-adjustments">drawer-adjustments</button>
      <button type="button" routerLink="/drawer-history">drawer-history</button>
      <button type="button" routerLink="/duration-service-report">duration-service-report</button>
      <button type="button" routerLink="/financial-reports-income-breakdown-by-category">financial-reports-income-breakdown-by-category</button>
      <button type="button" routerLink="/financial-reports-petty-cash-payment">financial-reports-petty-cash-payment</button>
      <button type="button" routerLink="/grn-summary-report">grn-summary-report</button>
      <button type="button" routerLink="/invoice-and-recipt-report-serial-wise">invoice-and-recipt-report-serial-wise</button>
      <button type="button" routerLink="/ip-income-category-wise-report">ip-income-category-wise-report</button>
      <button type="button" routerLink="/modality-downtime">modality-downtime</button>
      <button type="button" routerLink="/opd-and-inward-due-report">opd-and-inward-due-report</button>
      <button type="button" routerLink="/pharmacy-sale-report">pharmacy-sale-report</button>
      <button type="button" routerLink="/pretentive-maintainance-report">pretentive-maintainance-report</button>
      <button type="button" routerLink="/professional-fee-payment">professional-fee-payment</button>
      <button type="button" routerLink="/profit-matrix-report">profit-matrix-report</button>
      <button type="button" routerLink="/report-qb-item-list">report-qb-item-list</button>
      <button type="button" routerLink="/service-category-wise-bill-detail">service-category-wise-bill-detail</button>
      <button type="button" routerLink="/service-category-wise-bill-detail-opd">service-category-wise-bill-detail-opd</button>
      <button type="button" routerLink="/staff-gratuity">staff-gratuity</button>
      <button type="button" routerLink="/staff-over-time-report">staff-over-time-report</button>
      <button type="button" routerLink="/staff-payroll-by-department-by-roster">staff-payroll-by-department-by-roster</button>
      <button type="button" routerLink="/staff-payroll-report">staff-payroll-report</button>
      <button type="button" routerLink="/staff-payroll-selected-staff">staff-payroll-selected-staff</button>
      <button type="button" routerLink="/staff-paysheet-component-list">staff-paysheet-component-list</button>
      <button type="button" routerLink="/staff-salary-component-bank-wise-report">staff-salary-component-bank-wise-report</button>
      <button type="button" routerLink="/staff-salary-component-between-to-salary-cycles">staff-salary-component-between-to-salary-cycles</button>
      <button type="button" routerLink="/staff-salary-component-report">staff-salary-component-report</button>
      <button type="button" routerLink="/staff-salary-generate-or-delete-detail-report">staff-salary-generate-or-delete-detail-report</button>
      <button type="button" routerLink="/staff-salary-generate-or-not-report">staff-salary-generate-or-not-report</button>
      <button type="button" routerLink="/staff-salary-payment-to-bank">staff-salary-payment-to-bank</button>
      <button type="button" routerLink="/staff-salary-payment-to-bank-pay-past">staff-salary-payment-to-bank-pay-past</button>
      <button type="button" routerLink="/staff-salary-payment-to-bank-slip">staff-salary-payment-to-bank-slip</button>
      <button type="button" routerLink="/surgery-cost-estimation">surgery-cost-estimation</button>
      <button type="button" routerLink="/surgery-survey">surgery-survey</button>
      <button type="button" routerLink="/work-order-report">work-order-report</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:793: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappReportsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly cardPaymentReportControllerApi: CardPaymentReportControllerApi,
    private readonly consolidatedIncomeReportControllerApi: ConsolidatedIncomeReportControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly iouBillControllerApi: IouBillControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
    private readonly quickBookReportControllerApi: QuickBookReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-index-xhtml');
  }

  protected navigateToAssetRegister(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetRegister().subscribe({
      next: () => {
        void this.router.navigateByUrl('/asset-register');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetRegister', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPoStatusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToPoStatusReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/po-status-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPoStatusReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeAssetIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeAssetIssue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-asset-issue');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeAssetIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFixedAssetIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFixedAssetIssue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fixed-asset-issue');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFixedAssetIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssetWarentyExpireReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetWarentyExpireReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/asset-warranty-expire-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetWarentyExpireReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssetGrnReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetGrnReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/asset-grn-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetGrnReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssetTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetTransferReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/assest-transfer-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetTransferReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssetAmcExpiryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetAmcExpiryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/assest-amc-expiry-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetAmcExpiryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssetAmcReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAssetAmcReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/amc-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssetAmcReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToTotalCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToTotalCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/total-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToTotalCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToAllCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToAllCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToAllCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-reports-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToCashierDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToCashierDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-detailed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToCashierDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllDrawers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListAllDrawers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-drawers');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllDrawers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllCashierHandovers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToAllCashierHandovers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-cashier-shifts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllCashierHandovers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverStatusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.navigateToHandoverStatusReport
    // business logic not yet extracted for navigateToHandoverStatusReport — see eir::uir's module docs
    console.warn("navigateToHandoverStatusReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /handover-status-report; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/reports/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToShiftEndCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToShiftEndCash().subscribe({
      next: () => {
        void this.router.navigateByUrl('/shift-end-cash-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToShiftEndCash', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToActiveShiftsReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToActiveShiftsReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/active-shifts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToActiveShiftsReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIouConversionBillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.iouBillControllerApi.navigateToIouConversionBillReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/iou-conversion-bill-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIouConversionBillReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIouConversionPaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.iouBillControllerApi.navigateToIouConversionPaymentReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/iou-conversion-payment-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIouConversionPaymentReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFundTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFundTransferReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/float-transfer-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFundTransferReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToShiftStartAndEnd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToShiftStartAndEnd().subscribe({
      next: () => {
        void this.router.navigateByUrl('/shift-start-and-ends');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToShiftStartAndEnd', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierLabReportsPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCourierLabReportsPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/courier-lab-report-print');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierLabReportsPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCReportsPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCReportsPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-report-print');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCReportsPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCCurrentBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCCurrentBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-current-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCCurrentBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCReceiptReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCReceiptReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-recipt-reports');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCReceiptReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBillWiseDetailReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCBillWiseDetailReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-bill-wise-detail-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBillWiseDetailReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCWiseInvoiceListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCWiseInvoiceListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-wise-invoice-list-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCWiseInvoiceListReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCStatementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCStatementReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-statement-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCStatementReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCWiseSummaryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCWiseSummaryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-wise-summary-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCWiseSummaryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTestWiseCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToTestWiseCountReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-test-wise-count-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTestWiseCountReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCCRouteAnalysisReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCRouteAnalysisReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/route-analysis-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCRouteAnalysisReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBookReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCBookReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-book-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBookReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBookWiseDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCBookWiseDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-centre-book-wise-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBookWiseDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCInvestigationListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCInvestigationListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-investigation-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCInvestigationListReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBillItemListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCCBillItemListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-bill-item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBillItemListReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dashboard');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDailyReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDailyReturn().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-return');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToConsolidatedIncomeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.consolidatedIncomeReportControllerApi.navigateToConsolidatedIncomeReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/consolidated-income-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToConsolidatedIncomeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToDiscount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/discount');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOutsidePayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToOutsidePayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/outside-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOutsidePayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditInvoiceDispatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToCreditInvoiceDispatch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-invoice-dispatch-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditInvoiceDispatch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToWhtReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToWhtReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/wht');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToWhtReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToStaffWelfareBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToStaffWelfareBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-staff-welfare');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToStaffWelfareBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPackageReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/package-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToDepartmentRevenueReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToDepartmentRevenueReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-revenue-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToDepartmentRevenueReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSettlement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPaymentSettlement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-settlement-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSettlement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCardPaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cardPaymentReportControllerApi.navigateToCardPaymentReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/card-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCardPaymentReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDueSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDueSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-inward-due-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDueSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDueSearchCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDueSearchCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-inward-due-search-credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDueSearchCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDueAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDueAge().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-inward-due-age');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDueAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDueAgeCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDueAgeCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-inward-due-age-credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDueAgeCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDueAgeDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToDueAgeDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-reports-inward-due-age-credit-company-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDueAgeDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExcessSearchCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExcessSearchCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company-inward-excess');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExcessSearchCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExcessAgeCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExcessAgeCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company-inward-excess-age');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExcessAgeCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExcessSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExcessSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-inward-excess');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExcessSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExcessAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExcessAge().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-inward-excess-age');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExcessAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProfessionalFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToProfessionalFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-fees-opd');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProfessionalFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProfessionalFeePayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToProfessionalFeePayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-fee-payments-opd');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProfessionalFeePayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToProfessionalPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-payment-reports-professional-payments-opd');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProfessionalPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToDepartmentReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-details');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeToRetired(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeToRetired().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-to-retired');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeToRetired', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeEndofProbation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeEndofProbation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-end-of-probation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeEndofProbation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAttendanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAttendanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/attendance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAttendanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLateInAndEarlyOut(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLateInAndEarlyOut().subscribe({
      next: () => {
        void this.router.navigateByUrl('/late-in-and-early-out');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLateInAndEarlyOut', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffShiftDetailsByStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStaffShiftDetailsByStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-shift-details-by-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffShiftDetailsByStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVerifiedReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToVerifiedReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/verified-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVerifiedReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFingerPrintRecordByLogged(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFingerPrintRecordByLogged().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fingerprint-record-by-logged');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFingerPrintRecordByLogged', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFingerPrintRecordByVerified(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFingerPrintRecordByVerified().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fingerprint-record-by-verified');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFingerPrintRecordByVerified', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFingerPrintRecordNoShiftSettled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFingerPrintRecordNoShiftSettled().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fingerprint-record-no-shift-settled');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFingerPrintRecordNoShiftSettled', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFingerPrintApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFingerPrintApprove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fingerprint-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFingerPrintApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLeaveForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLeaveForm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/leave-form');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLeaveForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdditionalFormReportVerification(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdditionalFormReportVerification().subscribe({
      next: () => {
        void this.router.navigateByUrl('/additional-form-report-veification');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdditionalFormReportVerification', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOnlineFormStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToOnlineFormStatus().subscribe({
      next: () => {
        void this.router.navigateByUrl('/online-form-status');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOnlineFormStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLeaveReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLeaveReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/leave-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLeaveReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLeaveReportSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLeaveReportSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/leave-report-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLeaveReportSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLateLeaveDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLateLeaveDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/late-leave-details');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLateLeaveDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLeaveSummeryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLeaveSummeryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/leave-summery-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLeaveSummeryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffShiftReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStaffShiftReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-shift-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffShiftReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRosterTimeAndVerifyTime(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToRosterTimeAndVerifyTime().subscribe({
      next: () => {
        void this.router.navigateByUrl('/roster-tabel-verify-time');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRosterTimeAndVerifyTime', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHeadCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToHeadCountReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/head-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHeadCountReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeWorkedDayReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeWorkedDayReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-worked-day-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeWorkedDayReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmployeeWorkedDayReportSalaryCycle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEmployeeWorkedDayReportSalaryCycle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/employee-worked-day-report-salary-cycle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmployeeWorkedDayReportSalaryCycle', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMonthendEmployeeWorkingTimeAndOvertime(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToMonthendEmployeeWorkingTimeAndOvertime().subscribe({
      next: () => {
        void this.router.navigateByUrl('/monthend-employee-working-time-and-overtime');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMonthendEmployeeWorkingTimeAndOvertime', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMonthEndEmployeeNoPayReportByMinutes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToMonthEndEmployeeNoPayReportByMinutes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/month-end-employee-nopay-report-by-minutes');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMonthEndEmployeeNoPayReportByMinutes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMonthEndEmployeeSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToMonthEndEmployeeSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/month-end-employee-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMonthEndEmployeeSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFingerAnalysisReportBySalaryCycle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToFingerAnalysisReportBySalaryCycle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/finger-analysis-report-by-salary-cycle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFingerAnalysisReportBySalaryCycle', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionDischargeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdmissionDischargeReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admission-discharge-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionDischargeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIpUnsettledInvoices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToIpUnsettledInvoices().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ip-unsettled-invoices');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIpUnsettledInvoices', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRoomChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToRoomChange().subscribe({
      next: () => {
        void this.router.navigateByUrl('/room-change');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRoomChange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionCategoryWiseAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdmissionCategoryWiseAdmission().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admission-category-wise-admission');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionCategoryWiseAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIpServiceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToIpServiceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ip-service-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIpServiceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdmissionReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ip-admission-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClosingStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToClosingStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/closing-stock-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClosingStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToconsumption(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToconsumption().subscribe({
      next: () => {
        void this.router.navigateByUrl('/consumption');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToconsumption', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToConsumptionDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToConsumptionDto().subscribe({
      next: () => {
        void this.router.navigateByUrl('/consumption-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToConsumptionDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStockTransferReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/stock-transfer-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockTransferReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientDirectIssueReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToInpatientDirectIssueReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inpatient-direct-issue-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientDirectIssueReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCostOfGoodsSold(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCostOfGoodsSold().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cost-of-goods-sold');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCostOfGoodsSold', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGoodInTransit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToGoodInTransit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/good-in-transit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGoodInTransit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGrnReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToGrnReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/grn-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGrnReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBatchWiseStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToBatchWiseStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/closing-stock-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBatchWiseStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSlowFastNoneMovement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSlowFastNoneMovement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/slow-fast-none-movement');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSlowFastNoneMovement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGrn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToGrn().subscribe({
      next: () => {
        void this.router.navigateByUrl('/reports-inventory-reports-grn');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGrn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBeforeStockTaking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToBeforeStockTaking().subscribe({
      next: () => {
        void this.router.navigateByUrl('/before-stock-taking');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBeforeStockTaking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAfterStockTaking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAfterStockTaking().subscribe({
      next: () => {
        void this.router.navigateByUrl('/after-stock-taking');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAfterStockTaking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockLedgerDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStockLedgerDto().subscribe({
      next: () => {
        void this.router.navigateByUrl('/stock-ledger-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockLedgerDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockLedger(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStockLedger().subscribe({
      next: () => {
        void this.router.navigateByUrl('/stock-ledger');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockLedger', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExpiryItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExpiryItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/expiry-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExpiryItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGrnReturnVarianceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToGrnReturnVarianceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/grn-return-variance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGrnReturnVarianceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabReportsTestCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLabReportsTestCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/test-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabReportsTestCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTestWiseCountReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToTestWiseCountReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/test-wise-count-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTestWiseCountReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabBillItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToLabBillItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-bill-item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabBillItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTurnAroundTimeDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToTurnAroundTimeDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/turn-around-time-details');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTurnAroundTimeDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTurnAroundTimeHourly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToTurnAroundTimeHourly().subscribe({
      next: () => {
        void this.router.navigateByUrl('/turn-around-time-hourly');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTurnAroundTimeHourly', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabPeakHourStatistics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLabPeakHourStatistics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/peak-hour-statistics');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabPeakHourStatistics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSampleCarrierReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSampleCarrierReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sample-carrier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSampleCarrierReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabOrganismAntibioticSensitivityReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLabOrganismAntibioticSensitivityReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/organism-antibiotic-sensitivity');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabOrganismAntibioticSensitivityReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabInvetigationWiseReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLabInvetigationWiseReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-wise-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabInvetigationWiseReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAnnualTestStatistics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAnnualTestStatistics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/annual-test-statistics');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAnnualTestStatistics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExternalLaboratoryWorkloadReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToExternalLaboratoryWorkloadReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/external-laboratory-workload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExternalLaboratoryWorkloadReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaboratoryWorkloadReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLaboratoryWorkloadReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratory-workload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaboratoryWorkloadReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationMonthEndSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToInvestigationMonthEndSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-month-end-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationMonthEndSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationMonthEndDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToInvestigationMonthEndDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-month-end-detailed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationMonthEndDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabRegisterReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToLabRegisterReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-register');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabRegisterReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectionCenterStatement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCollectionCenterStatement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-statement');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectionCenterStatement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRoomOccupancyReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToRoomOccupancyReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/room-occupancy-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRoomOccupancyReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSugeryStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSugeryStatus().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-status');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSugeryStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagementAdmissionCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToManagementAdmissionCountReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/referring-doctor-wise-revenue');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagementAdmissionCountReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReferringDoctorWiseRevenueDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToReferringDoctorWiseRevenueDto().subscribe({
      next: () => {
        void this.router.navigateByUrl('/referring-doctor-wise-revenue-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReferringDoctorWiseRevenueDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOtRoomWiseSergeryCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToOtRoomWiseSergeryCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ot-room-wise-surgery-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOtRoomWiseSergeryCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSurgeryWiseCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSurgeryWiseCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-wise-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSurgeryWiseCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSurgeryCountDoctorWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSurgeryCountDoctorWise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-count-doctor-wise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSurgeryCountDoctorWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSurgeryCountTypeWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSurgeryCountTypeWise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-count-type');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSurgeryCountTypeWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionCountConsultationWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdmissionCountConsultationWise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admission-count-consultant-wise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionCountConsultationWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionCountPaymentTypeWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToAdmissionCountPaymentTypeWise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admission-count-payment-type-wise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionCountPaymentTypeWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagementHospitalCensusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToManagementHospitalCensusReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hospital-census');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagementHospitalCensusReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToROOMOCCUPANCY(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToROOMOCCUPANCY().subscribe({
      next: () => {
        void this.router.navigateByUrl('/room-occupancy');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToROOMOCCUPANCY', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdWeeklyReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToOpdWeeklyReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-weekly');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdWeeklyReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSpecialityDoctorWiseIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSpecialityDoctorWiseIncome().subscribe({
      next: () => {
        void this.router.navigateByUrl('/specility-doctor-wise-income-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSpecialityDoctorWiseIncome', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDailyReturnImportForQbReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.quickBookReportControllerApi.navigateToDailyReturnImportForQbReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-qb-day-income-with-out-professional');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyReturnImportForQbReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffPayrollAccountant(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/reports/salary_reports/staff_payroll_accountant?faces-redirect=true?faces-redirect=true" unresolved: unsupported_query_parameter (source: src/main/webapp/reports/index.xhtml)
    this.reportControllerApi.navigateToStaffPayrollAccountant().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffPayrollAccountant', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNopayandSalaryAllowanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToNopayandSalaryAllowanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/nopay-and-salary-allowance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNopayandSalaryAllowanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffSalaryBankWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToStaffSalaryBankWise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-salary-bank-wise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffSalaryBankWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEPF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToEPF().subscribe({
      next: () => {
        void this.router.navigateByUrl('/epf');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEPF', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToETF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToETF().subscribe({
      next: () => {
        void this.router.navigateByUrl('/etf');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToETF', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientJourney(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToPatientJourney().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-journey');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientJourney', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSpecialityWiseDemograhicData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToSpecialityWiseDemograhicData().subscribe({
      next: () => {
        void this.router.navigateByUrl('/speciality-wise-demographic-data');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSpecialityWiseDemograhicData', error);
        this.submitting.set(false);
      },
    });
  }
}
