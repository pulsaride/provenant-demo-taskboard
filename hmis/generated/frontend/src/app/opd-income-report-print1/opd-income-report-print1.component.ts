import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { OpdReportControllerApi } from '../api/opd-report-controller.api';

@Component({
  selector: 'app-opd-income-report-print1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> All Sales Report <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to opdReportController.department.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center mt-2" style=" font-size: 12px;">
              <div class="d-flex gap-3">
                From Date
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-3">
                To Date
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div></div>
            </div>
            <div class="d-flex justify-content-between mt-2 w-100 gap-2" style=" font-size: 16px;" id="toinsdept">
              <div class="d-flex gap-2"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to opdReportController.toInstitution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to opdReportController.toDepartment.name not emitted: endpoint_not_available --> </div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 7mm; font-weight: 700;"> No </th>
                  <th style="width: 25mm;font-weight: 700;"> OrderNo </th>
                  <th style="width: 67mm; font-weight: 700; text-align: left;"> Patient Name </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Date </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Net Total </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Cash </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Card </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Cheque </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center;"> # </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> IP Credit </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> OP Credit </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Staff Credit </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Agent Credit </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Total </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Discount </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Service Charge </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Actual Total </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to opdReportController.bundle.rows not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td style="width: 8mm;"></td>
                  <td style="width: 25mm; text-align: left;"></td>
                  <td style="width: 67mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.netTotal not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.cashValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.cardValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.chequeValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 10mm; text-align: center;"> - </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.inpatientCreditValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.opdCreditValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.staffValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.agentValue not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.grossTotal not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.discount not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.serviceCharge not emitted: endpoint_not_available --> </td>
                  <td style="width: 17mm; text-align: right;"> <!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.netTotal not emitted: endpoint_not_available --> </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/opd-income-report" [queryParams]="conversation.carried()">opd-income-report</button>
    </form>
  `,
})
export class OpdIncomeReportPrint1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected opdReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly opdReportControllerApi: OpdReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-summary-reports-opd-income-report-print1-xhtml');
    this.opdReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('opdReportController.fromDate', error); },
    });
    this.opdReportControllerApi.getToDate().subscribe({
      next: (value) => { this.opdReportController.toDate = value;  },
      error: (error: unknown) => { console.error('opdReportController.toDate', error); },
    });
  }
}
