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
  selector: 'app-opd-income-report-print',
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
          <div class="text-center title-1"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
          <div class="text-center title-2"> OPD Income Daily Summary Report </div>
          <div class="filters-box">
            <table class="filters-grid">
              <tr>
                <td class="label text-right" style="width: 20%;">From Date</td>
                <td class="value" style="width: 30%;">
                  <span>{{ displayValues.fromDate }}</span>
                </td>
                <td class="label text-right" style="width: 20%;">To Date</td>
                <td class="value" style="width: 30%;">
                  <span>{{ displayValues.toDate }}</span>
                </td>
              </tr>
              <tr>
                <td class="label text-right">Billing Institution</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
                <td class="label text-right">Billing Site</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td class="label text-right">Billing Department</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
                <td class="label text-right">Admission Type</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td class="label text-right">Service Institution</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
                <td class="label text-right">Service Site</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td class="label text-right">Service Department</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
                <td class="label text-right">Discount Scheme</td>
                <td class="muted"><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
            </table>
          </div>
          <table>
            <thead>
              <tr>
                <th style="width: 10mm;" class="text-center">No</th>
                <th style="width: 22mm;" class="text-left">Date</th>
                <th style="width: 20mm;" class="text-right">Net Total</th>
                <th style="width: 20mm;" class="text-right">Cash</th>
                <th style="width: 20mm;" class="text-right">Card</th>
                <th style="width: 20mm;" class="text-right">Cheque</th>
                <th style="width: 22mm;" class="text-right">IP Credit</th>
                <th style="width: 22mm;" class="text-right">OP Credit</th>
                <th style="width: 22mm;" class="text-right">Staff Credit</th>
                <th style="width: 22mm;" class="text-right">Agent Credit</th>
                <th style="width: 20mm;" class="text-right">Total</th>
                <th style="width: 22mm;" class="text-right">Discount</th>
                <th style="width: 26mm;" class="text-right">Service Charge</th>
                <th style="width: 24mm;" class="text-right">Actual Total</th>
              </tr>
            </thead>
            <tbody>
      <!-- TODO(widget): ui:repeat bound to opdReportController.bundle.rows not emitted: endpoint_not_available -->
            </tbody>
            <tfoot>
              <tr>
                <td></td>
                <td class="text-left">Totals</td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.netTotal not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.cashValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.cardValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.chequeValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.inpatientCreditValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.opdCreditValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.staffValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.agentValue not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.grossTotal not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.discount not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.serviceCharge not emitted: endpoint_not_available --></td>
                <td class="text-right"><!-- TODO(widget): output bound to opdReportController.bundle.summaryRow.netTotal not emitted: endpoint_not_available --></td>
              </tr>
            </tfoot>
          </table>
        </div>
      }
      <button type="button" routerLink="/opd-income-report" [queryParams]="conversation.carried()">opd-income-report</button>
    </form>
  `,
})
export class OpdIncomeReportPrintComponent implements OnInit {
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-summary-reports-opd-income-report-print-xhtml');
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
