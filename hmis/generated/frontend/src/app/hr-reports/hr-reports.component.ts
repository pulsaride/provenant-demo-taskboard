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
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { StaffBasicControllerApi } from '../api/staff-basic-controller.api';

@Component({
  selector: 'app-hr-reports',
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
        <div class="container-flex">
          <div class="row">
            <div class="col-2">
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">HR Analytics</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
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
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(6) Staff Paysheet Component List</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(7) Staff Salary Payment To Bank</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(7.1) Staff Salary Bank Vise</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(8) Staff Salary Component</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(8.1) Staff Salary Component(Bank Vise)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9) EPF</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9.1) ETF</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9.2) EPF ETF(Export)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(10) Staff Salary Generate Or Not Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(11) Staff Salary Generate Or Delete Detail Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(12) Staff Gratuity</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Attendance Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(6) Late In and Early Out</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(8) Staff Shift Detail By Staff</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(9) Verified Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Department Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Employee Detail</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Employee Detail Zone Code</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Employee EPF Detail</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(5) Employee Retierd Details</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Staff Shift Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Staff Extra Shift</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Entered Shift Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Finger Print Record By Logged</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Finger Print Record By Verified</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Finger Print Record No Shift Setted</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Finger Print Approve</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Head Count</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Employee Worked Day Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2.1) Employee Worked Day Report(New)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Month End Employee Working Time + Over Time Report-By Minute</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3.1) Month End Employee Working Time + Over Time Report-By Minute(Minute)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3.2) Month End Employee Working Time + Over Time Report-By Minute(Minute) Summary (New)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Month End Employee (No Pay) Report-By Minute</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(5) Month End Employee Summary</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Leave Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Leave Report Summary</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Leave Report Detail By Staff</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Late Leave</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Late Leave(Detail)</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Worked Time</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Over Time</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Staff Shift History</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Finger Print History</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Additional Form Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Leave Form Report</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Additional Form Report Varification</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Form Report That Not Comes To Analysed</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(6) Staff Paysheet Component List</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(7) Staff Salary Payment To Bank</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(7.1) Staff Salary Bank Vise</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(8) Staff Salary Component</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(8.1) Staff Salary Component(Bank Vise)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9) EPF</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9.1) ETF</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeItemNul()" [disabled]="submitting()">(9.2) EPF ETF(Export)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(10) Staff Salary Generate Or Not Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(11) Staff Salary Generate Or Delete Detail Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(12) Staff Gratuity</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Attendance Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Early In</button>
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Early Out</button>
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Late In</button>
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(5) Late Out</button>
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(6) Late In and Early Out</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(8) Staff Shift Detail By Staff</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(9) Verified Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Department Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Employee Detail</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Employee Detail Zone Code</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Employee EPF Detail</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(5) Employee Retierd Details</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Staff Shift Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Staff Extra Shift</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Entered Shift Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Finger Print Record By Logged</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Finger Print Record By Verified</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Finger Print Record No Shift Setted</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Finger Print Approve</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Head Count</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Employee Worked Day Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2.1) Employee Worked Day Report(New)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Month End Employee Working Time + Over Time Report-By Minute</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3.1) Month End Employee Working Time + Over Time Report-By Minute(Minute)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3.2) Month End Employee Working Time + Over Time Report-By Minute(Minute) Summary (New)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Month End Employee (No Pay) Report-By Minute</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(5) Month End Employee Summary</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Leave Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Leave Report Summary</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Leave Report Detail By Staff</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Late Leave</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Late Leave(Detail)</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Worked Time</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Over Time</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Staff Shift History</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Finger Print History</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(1) Additional Form Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(2) Leave Form Report</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(3) Additional Form Report Varification</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">(4) Form Report That Not Comes To Analysed</button>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): component_library_not_modelled -->
                </div>
              </div>
            </div>
            <div class="col-10"></div>
          </div>
        </div>
      }
      <button type="button" routerLink="/hr-form-staff-additional-report">hr-form-staff-additional-report</button>
      <button type="button" routerLink="/hr-form-staff-additional-report-1">hr-form-staff-additional-report-1</button>
      <button type="button" routerLink="/hr-form-staff-form-report">hr-form-staff-form-report</button>
      <button type="button" routerLink="/hr-form-staff-leave-report">hr-form-staff-leave-report</button>
      <button type="button" routerLink="/hr-form-staff-shift-report">hr-form-staff-shift-report</button>
      <button type="button" routerLink="/hr-report-attendance">hr-report-attendance</button>
      <button type="button" routerLink="/hr-report-attendance-late-in-early-out">hr-report-attendance-late-in-early-out</button>
      <button type="button" routerLink="/hr-report-department">hr-report-department</button>
      <button type="button" routerLink="/hr-report-employee-detail">hr-report-employee-detail</button>
      <button type="button" routerLink="/hr-report-employee-detail-1">hr-report-employee-detail-1</button>
      <button type="button" routerLink="/hr-report-employee-detail-zone-code">hr-report-employee-detail-zone-code</button>
      <button type="button" routerLink="/hr-report-epf-detail">hr-report-epf-detail</button>
      <button type="button" routerLink="/hr-report-finger-print-history">hr-report-finger-print-history</button>
      <button type="button" routerLink="/hr-report-finger-print-record-approved">hr-report-finger-print-record-approved</button>
      <button type="button" routerLink="/hr-report-finger-print-record-logged">hr-report-finger-print-record-logged</button>
      <button type="button" routerLink="/hr-report-finger-print-record-no-shift-setted">hr-report-finger-print-record-no-shift-setted</button>
      <button type="button" routerLink="/hr-report-finger-print-record-verified">hr-report-finger-print-record-verified</button>
      <button type="button" routerLink="/hr-report-grativity">hr-report-grativity</button>
      <button type="button" routerLink="/hr-report-head-count">hr-report-head-count</button>
      <button type="button" routerLink="/hr-report-leave">hr-report-leave</button>
      <button type="button" routerLink="/hr-report-leave-summery">hr-report-leave-summery</button>
      <button type="button" routerLink="/hr-report-leave-summery-by-staff">hr-report-leave-summery-by-staff</button>
      <button type="button" routerLink="/hr-report-leave-system">hr-report-leave-system</button>
      <button type="button" routerLink="/hr-report-leave-system-1">hr-report-leave-system-1</button>
      <button type="button" routerLink="/hr-report-month-end-employee-date">hr-report-month-end-employee-date</button>
      <button type="button" routerLink="/hr-report-month-end-employee-date-1">hr-report-month-end-employee-date-1</button>
      <button type="button" routerLink="/hr-report-month-end-staff-shift-data">hr-report-month-end-staff-shift-data</button>
      <button type="button" routerLink="/hr-report-month-end-work-time">hr-report-month-end-work-time</button>
      <button type="button" routerLink="/hr-report-month-end-work-time-miniuts">hr-report-month-end-work-time-miniuts</button>
      <button type="button" routerLink="/hr-report-month-end-work-time-miniuts-summery">hr-report-month-end-work-time-miniuts-summery</button>
      <button type="button" routerLink="/hr-report-month-end-work-time-no-pay">hr-report-month-end-work-time-no-pay</button>
      <button type="button" routerLink="/hr-report-over-time">hr-report-over-time</button>
      <button type="button" routerLink="/hr-report-ph-date">hr-report-ph-date</button>
      <button type="button" routerLink="/hr-report-staff-epf-etf">hr-report-staff-epf-etf</button>
      <button type="button" routerLink="/hr-report-staff-epf-etf-1">hr-report-staff-epf-etf-1</button>
      <button type="button" routerLink="/hr-report-staff-epf-etf-to-export">hr-report-staff-epf-etf-to-export</button>
      <button type="button" routerLink="/hr-report-staff-no-pay-and-late">hr-report-staff-no-pay-and-late</button>
      <button type="button" routerLink="/hr-report-staff-over-time">hr-report-staff-over-time</button>
      <button type="button" routerLink="/hr-report-staff-payroll">hr-report-staff-payroll</button>
      <button type="button" routerLink="/hr-report-staff-payroll-1">hr-report-staff-payroll-1</button>
      <button type="button" routerLink="/hr-report-staff-payroll-department">hr-report-staff-payroll-department</button>
      <button type="button" routerLink="/hr-report-staff-payroll-roster">hr-report-staff-payroll-roster</button>
      <button type="button" routerLink="/hr-report-staff-salary">hr-report-staff-salary</button>
      <button type="button" routerLink="/hr-report-staff-salary-by-department">hr-report-staff-salary-by-department</button>
      <button type="button" routerLink="/hr-report-staff-salary-component">hr-report-staff-salary-component</button>
      <button type="button" routerLink="/hr-report-staff-salary-component-summery-bank-vise">hr-report-staff-salary-component-summery-bank-vise</button>
      <button type="button" routerLink="/hr-report-staff-salary-deleted-report">hr-report-staff-salary-deleted-report</button>
      <button type="button" routerLink="/hr-report-staff-salary-generate-or-not">hr-report-staff-salary-generate-or-not</button>
      <button type="button" routerLink="/hr-report-staff-salary-payment-bank">hr-report-staff-salary-payment-bank</button>
      <button type="button" routerLink="/hr-report-staff-salary-payment-bank-summery">hr-report-staff-salary-payment-bank-summery</button>
      <button type="button" routerLink="/hr-report-staff-shift">hr-report-staff-shift</button>
      <button type="button" routerLink="/hr-report-staff-shift-detail">hr-report-staff-shift-detail</button>
      <button type="button" routerLink="/hr-report-staff-shift-extra">hr-report-staff-shift-extra</button>
      <button type="button" routerLink="/hr-report-staff-shift-history">hr-report-staff-shift-history</button>
      <button type="button" routerLink="/hr-report-summery-by-staff">hr-report-summery-by-staff</button>
      <button type="button" routerLink="/hr-shift-report">hr-shift-report</button>
      <button type="button" routerLink="/hr-shift-staff-edit-search">hr-shift-staff-edit-search</button>
      <button type="button" routerLink="/hr-staff-finger-edit-search">hr-staff-finger-edit-search</button>
      <button type="button" routerLink="/hr-staff-leave-edit-search">hr-staff-leave-edit-search</button>
      <button type="button" routerLink="/hr-staff-paysheet-component-list">hr-staff-paysheet-component-list</button>
      <button type="button" routerLink="/hr-staff-salary-1">hr-staff-salary-1</button>
      <button type="button" routerLink="/report-staff-details">report-staff-details</button>
    </form>
  `,
})
export class HrReportsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly staffBasicControllerApi: StaffBasicControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-reports-xhtml');
  }

  protected makeItemNul(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.makeItemNul().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeItemNul', error);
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
    this.hrReportControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
