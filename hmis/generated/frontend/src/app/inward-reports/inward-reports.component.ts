import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';

@Component({
  selector: 'app-inward-reports',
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
        <div class="row">
          <div class="col-3">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Admission Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Admission Report by Consultant</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Admission Detail By Admitted Date</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Discharge Detail By Discharged Date</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Balance Payment Report(D)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Balance Payment Report(Credit)(D)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Inward Charge Type Summary by BHT</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Inward Charge Type Breakdown by BHT</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Vice Income by Categories</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Break Down (TAB Format)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Break Down (Table Format)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Inpatient Invoice Journal</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Professional &amp; Other Fee Summary</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Deposit and Credit Settlement Summary</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Deposit and Credit Settlement Detail</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Combined Inward Payments</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Deposit Detail</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Deposit Detail with Credit Companies</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Inpatient Credit Company Payment Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Credit Company Debtor Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Credit Company Commitment Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Credit Company Debtor Report (Grouped)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Deposits of Undischarged Patient and Complete Payments of Discharged Patients</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Complete Payments of Discharged Patient</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Deposit of Undischarged Patient</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">All Payment By Created Date</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Deposit of Admitted Patient</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date Discharge Only</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">All Payment of Discharged Patient</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date Not Discharged</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">All Deposit of Not Discharged Patient</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">All Deposit of Not Discharged Patient by BHT</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Discharged List and Due Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Discharged List and Due Report with Letter</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCoveringLetterBatch()" [disabled]="submitting()">Covering Letters (Multiple BHTs / Bills)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Due Search</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Due Search (Credit Company)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Due Age</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Due Age Detail</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Due Age (Credit Company)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Excess Search</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Excess Age</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Excess Search (Cash)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Excess Age (Cash)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Report By Bill</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Service Summary</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Report By Item</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Report By Item With Bill</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Out Side Bill Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Time Service Report</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Itemized Service Summary (OPD + Inward)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Issue By Bill Item</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">Doctor Payment (By Bill Item)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">Doctor Payment (By Bill)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">Doctor Payment Summary</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">Discharged/Not Discharged Doctor Payment Summary</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">Doctor Payment Due Report Inward</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makenull()" [disabled]="submitting()">All Doctors Search</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToInwardProfessionalPaymentReport()" [disabled]="submitting()">Inpatient Professional Payment Report</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Admission Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Admission Report by Consultant</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Admission Detail By Admitted Date</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Discharge Detail By Discharged Date</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Balance Payment Report(D)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Balance Payment Report(Credit)(D)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Inward Charge Type Summary by BHT</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Inward Charge Type Breakdown by BHT</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Vice Income by Categories</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Break Down (TAB Format)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Break Down (Table Format)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Inpatient Invoice Journal</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Professional &amp; Other Fee Summary</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" (click)="errorCheck()" [disabled]="submitting()">Error</button>
            <button type="button" (click)="errorCheck2()" [disabled]="submitting()">Reset Nurse Speciality</button>
            <button type="button" (click)="errorCorrectionPharmacy()" [disabled]="submitting()">Reset Gross Pharmacy</button>
            <button type="button" (click)="errorCorrectionService()" [disabled]="submitting()">Reset Gross Service</button>
            <button type="button" (click)="restFeeType()" [disabled]="submitting()">Reset Fee Type</button>
            <button type="button" (click)="errorCorrection2()" [disabled]="submitting()">Reset Discount Pharmacy</button>
            <button type="button" (click)="errorCorrecion()" [disabled]="submitting()">Create Patient Item</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Deposit and Credit Settlement Summary</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Deposit and Credit Settlement Detail</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Combined Inward Payments</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Deposit Detail</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Deposit Detail with Credit Companies</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Inpatient Credit Company Payment Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Credit Company Debtor Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="resetCreditCompanyReports()" [disabled]="submitting()">Credit Company Commitment Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Credit Company Debtor Report (Grouped)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Deposits of Undischarged Patient and Complete Payments of Discharged Patients</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Complete Payments of Discharged Patient</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Deposit of Undischarged Patient</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">All Payment By Created Date</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Deposit of Admitted Patient</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date Discharge Only</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">All Payment of Discharged Patient</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Payment By Created Date Not Discharged</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">All Deposit of Not Discharged Patient</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">All Deposit of Not Discharged Patient by BHT</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Discharged List and Due Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Discharged List and Due Report with Letter</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCoveringLetterBatch()" [disabled]="submitting()">Covering Letters (Multiple BHTs / Bills)</button>
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Due Search</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Due Search (Credit Company)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Due Age</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Due Age Detail</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Due Age (Credit Company)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Excess Search</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Excess Age</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Excess Search (Cash)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Excess Age (Cash)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Report By Bill</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Service Summary</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Report By Item</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Report By Item With Bill</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Out Side Bill Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Time Service Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">Itemized Service Summary (OPD + Inward)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="flex-grow-1" (click)="makeNull()" [disabled]="submitting()">BHT Issue By Bill Item</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Surgery Details</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">Doctor Payment (By Bill Item)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">Doctor Payment (By Bill)</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">Doctor Payment Summary</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">Discharged/Not Discharged Doctor Payment Summary</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">Doctor Payment Due Report Inward</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="makenull()" [disabled]="submitting()">All Doctors Search</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <button type="button" class="flex-grow-1" (click)="navigateToInwardProfessionalPaymentReport()" [disabled]="submitting()">Inpatient Professional Payment Report</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
          </div>
          <div class="col-9"></div>
        </div>
      }
      <button type="button" routerLink="/admission-book">admission-book</button>
      <button type="button" routerLink="/all-payment-by-created-date-discharged-only">all-payment-by-created-date-discharged-only</button>
      <button type="button" routerLink="/bht-deposit-by-created-date-all">bht-deposit-by-created-date-all</button>
      <button type="button" routerLink="/bht-deposit-by-created-date-discharged">bht-deposit-by-created-date-discharged</button>
      <button type="button" routerLink="/bht-deposit-by-created-date-discharged-all">bht-deposit-by-created-date-discharged-all</button>
      <button type="button" routerLink="/bht-deposit-by-created-date-not-discharge">bht-deposit-by-created-date-not-discharge</button>
      <button type="button" routerLink="/bht-deposit-by-discharge-date">bht-deposit-by-discharge-date</button>
      <button type="button" routerLink="/bht-deposit-by-discharge-date-and-created-date">bht-deposit-by-discharge-date-and-created-date</button>
      <button type="button" routerLink="/bht-deposit-of-admitted-patient">bht-deposit-of-admitted-patient</button>
      <button type="button" routerLink="/bht-deposit-of-not-discharged-patient">bht-deposit-of-not-discharged-patient</button>
      <button type="button" routerLink="/bht-deposit-of-not-discharged-patient-by-bht">bht-deposit-of-not-discharged-patient-by-bht</button>
      <button type="button" routerLink="/cash-inward-access">cash-inward-access</button>
      <button type="button" routerLink="/cash-inward-access-age">cash-inward-access-age</button>
      <button type="button" routerLink="/credit-company-inward-access">credit-company-inward-access</button>
      <button type="button" routerLink="/credit-company-inward-access-age">credit-company-inward-access-age</button>
      <button type="button" routerLink="/credit-inward-due-age">credit-inward-due-age</button>
      <button type="button" routerLink="/credit-inward-due-age-credit-company">credit-inward-due-age-credit-company</button>
      <button type="button" routerLink="/credit-inward-due-age-credit-company-detail">credit-inward-due-age-credit-company-detail</button>
      <button type="button" routerLink="/credit-inward-due-search">credit-inward-due-search</button>
      <button type="button" routerLink="/credit-inward-due-search-credit-company">credit-inward-due-search-credit-company</button>
      <button type="button" routerLink="/discharge-book">discharge-book</button>
      <button type="button" routerLink="/discharge-book-no-changes-due">discharge-book-no-changes-due</button>
      <button type="button" routerLink="/discharge-book-no-changes-due-with-letter">discharge-book-no-changes-due-with-letter</button>
      <button type="button" routerLink="/inward-bill-final-break-down">inward-bill-final-break-down</button>
      <button type="button" routerLink="/inward-bill-intrim-finalized">inward-bill-intrim-finalized</button>
      <button type="button" routerLink="/inward-bill-intrim-finalized-error-correction">inward-bill-intrim-finalized-error-correction</button>
      <button type="button" routerLink="/inward-credit-company-commitment-report">inward-credit-company-commitment-report</button>
      <button type="button" routerLink="/inward-credit-company-debtor-grouped-report">inward-credit-company-debtor-grouped-report</button>
      <button type="button" routerLink="/inward-credit-company-debtor-report">inward-credit-company-debtor-report</button>
      <button type="button" routerLink="/inward-credit-company-payment-report">inward-credit-company-payment-report</button>
      <button type="button" routerLink="/inward-itemized-service-summary-dto">inward-itemized-service-summary-dto</button>
      <button type="button" routerLink="/inward-professional-payment-and-opd-payment-due">inward-professional-payment-and-opd-payment-due</button>
      <button type="button" routerLink="/inward-professional-payment-discharged-or-notdischarged">inward-professional-payment-discharged-or-notdischarged</button>
      <button type="button" routerLink="/inward-professional-payment-due">inward-professional-payment-due</button>
      <button type="button" routerLink="/inward-report-bht-bil">inward-report-bht-bil</button>
      <button type="button" routerLink="/inward-report-bht-deposit-detail">inward-report-bht-deposit-detail</button>
      <button type="button" routerLink="/inward-report-bht-deposit-detail-with-credit-companies">inward-report-bht-deposit-detail-with-credit-companies</button>
      <button type="button" routerLink="/inward-report-bht-income-by-caregories">inward-report-bht-income-by-caregories</button>
      <button type="button" routerLink="/inward-report-bht-income-by-caregories-bht">inward-report-bht-income-by-caregories-bht</button>
      <button type="button" routerLink="/inward-report-bht-inward-charge-category">inward-report-bht-inward-charge-category</button>
      <button type="button" routerLink="/inward-report-bht-inward-vat">inward-report-bht-inward-vat</button>
      <button type="button" routerLink="/inward-report-bht-payment-detail">inward-report-bht-payment-detail</button>
      <button type="button" routerLink="/inward-report-bht-payment-summary">inward-report-bht-payment-summary</button>
      <button type="button" routerLink="/inward-report-bht-room-detail">inward-report-bht-room-detail</button>
      <button type="button" routerLink="/inward-report-bht-vice-income-by-caregories">inward-report-bht-vice-income-by-caregories</button>
      <button type="button" routerLink="/inward-report-combined-payments">inward-report-combined-payments</button>
      <button type="button" routerLink="/inward-report-discount">inward-report-discount</button>
      <button type="button" routerLink="/inward-report-invoice-journal">inward-report-invoice-journal</button>
      <button type="button" routerLink="/inward-report-inward-charge-type-breakdown">inward-report-inward-charge-type-breakdown</button>
      <button type="button" routerLink="/inward-report-inward-charge-type-detail">inward-report-inward-charge-type-detail</button>
      <button type="button" routerLink="/inward-report-professional-done-payment">inward-report-professional-done-payment</button>
      <button type="button" routerLink="/inward-report-professional-fee-summary">inward-report-professional-fee-summary</button>
      <button type="button" routerLink="/inward-report-professional-payment-due">inward-report-professional-payment-due</button>
      <button type="button" routerLink="/inward-report-room">inward-report-room</button>
      <button type="button" routerLink="/inward-report-timed-service">inward-report-timed-service</button>
      <button type="button" routerLink="/inward-search-balance-payment">inward-search-balance-payment</button>
      <button type="button" routerLink="/inward-search-balance-payment-1">inward-search-balance-payment-1</button>
      <button type="button" routerLink="/pharmacy-report-bht-issue-by-item">pharmacy-report-bht-issue-by-item</button>
      <button type="button" routerLink="/report-admission-by-consultant">report-admission-by-consultant</button>
      <button type="button" routerLink="/report-admissions">report-admissions</button>
      <button type="button" routerLink="/report-all-doctors">report-all-doctors</button>
      <button type="button" routerLink="/report-bht-issue-by-bill-item">report-bht-issue-by-bill-item</button>
      <button type="button" routerLink="/report-doctor-payment">report-doctor-payment</button>
      <button type="button" routerLink="/report-doctor-payment-by-bill">report-doctor-payment-by-bill</button>
      <button type="button" routerLink="/report-doctor-payment-summery">report-doctor-payment-summery</button>
      <button type="button" routerLink="/report-md-inward-bill">report-md-inward-bill</button>
      <button type="button" routerLink="/report-md-inward-item">report-md-inward-item</button>
      <button type="button" routerLink="/report-md-inward-item-1">report-md-inward-item-1</button>
      <button type="button" routerLink="/report-md-inward-item-with-bill">report-md-inward-item-with-bill</button>
      <button type="button" routerLink="/report-out-side-inward-bill">report-out-side-inward-bill</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:673: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardReportsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
    private readonly inwardReportController1Api: InwardReportController1Api,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reports-xhtml');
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

  protected resetCreditCompanyReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportController1Api.resetCreditCompanyReports().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetCreditCompanyReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCoveringLetterBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: coveringLetterController.navigateToCoveringLetterBatch
    // business logic not yet extracted for navigateToCoveringLetterBatch — see eir::uir's module docs
    console.warn("navigateToCoveringLetterBatch: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-batch; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_reports.xhtml)
    this.submitting.set(false);
  }

  protected makenull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.makenull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makenull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardProfessionalPaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/inward_reports.xhtml)
    // TODO(nav): outcome "/inward/reports/inward_professional_payment_report_dto?faces-redirect=true" -> /inward-professional-payment-report-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_reports.xhtml)
    this.inwardReportControllerBhtApi.navigateToInwardProfessionalPaymentReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardProfessionalPaymentReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCheck(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCheck().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCheck', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCheck2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCheck2().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCheck2', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCorrectionPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCorrectionPharmacy().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCorrectionPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCorrectionService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCorrectionService().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCorrectionService', error);
        this.submitting.set(false);
      },
    });
  }

  protected restFeeType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.restFeeType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('restFeeType', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCorrection2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCorrection2().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCorrection2', error);
        this.submitting.set(false);
      },
    });
  }

  protected errorCorrecion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.errorCorrecion().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('errorCorrecion', error);
        this.submitting.set(false);
      },
    });
  }
}
