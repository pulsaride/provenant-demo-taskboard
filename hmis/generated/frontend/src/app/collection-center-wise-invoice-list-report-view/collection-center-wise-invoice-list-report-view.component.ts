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
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-collection-center-wise-invoice-list-report-view',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Collection Center Wise Invoice List Report Print <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            <div class="d-flex justify-content-center mt-2" style="font-size:12px; flex-wrap:wrap; gap:16px;">
              <div class="d-flex gap-2">
                From Date
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                To Date
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div class="d-flex gap-2"> Institution <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Site <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Department <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Agent Name <!-- TODO(ui_text): text_expression_not_carried --></div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700;"> S. No </th>
                  <th style="font-weight: 700;"> CC Code </th>
                  <th style="font-weight: 700;"> CC Name </th>
                  <th style="font-weight: 700;"> Bill No. </th>
                  <th style="font-weight: 700;"> Balance Before </th>
                  <th style="font-weight: 700;"> Transaction Value(Hos. Fee) </th>
                  <th style="font-weight: 700;"> CC (%) </th>
                  <th style="font-weight: 700;"> CC Aount </th>
                  <th style="font-weight: 700;"> After Balance </th>
                  <th style="font-weight: 700;"> Creator </th>
                  <th style="font-weight: 700;"> Created Date </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to reportsController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="5" style="margin-left: 1mm;"></td>
                  <td style="font-weight: 700; text-align: right;"> <!-- TODO(widget): output bound to reportsController.bundle.total not emitted: endpoint_not_available --> </td>
                  <td style="margin-left: 1mm;"></td>
                  <td style="font-weight: 700; text-align: right;"> <!-- TODO(widget): output bound to reportsController.bundle.ccTotal not emitted: endpoint_not_available --> </td>
                  <td colspan="3" style="margin-left: 1mm;"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/collection-center-wise-invoice-list-report" [queryParams]="conversation.carried()">collection-center-wise-invoice-list-report</button>
    </form>
  `,
})
export class CollectionCenterWiseInvoiceListReportViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-collection-center-reports-collection-center-wise-invoice-list-report-view-xhtml');
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value;  },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value;  },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
  }
}
