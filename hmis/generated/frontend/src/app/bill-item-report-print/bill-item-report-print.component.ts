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
import { OpdReportControllerBillItemReportBundleView } from '../api/models';

@Component({
  selector: 'app-bill-item-report-print',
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
        <div class="ui-panel w-100">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                Hospital Fee &amp; Doctor Fee Report (By Items) Print
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="paper">
              <div class="header">
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"> Hospital Fee &amp; Doctor Fee Report (By Items) </div>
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
              </div>
              Payment Summary
              <div class="mb-2">
                <table>
                  <thead>
                    <tr>
                      <th style="width: 70mm; font-weight: 700;"> Payment Method </th>
                      <th style="width: 35mm; font-weight: 700; text-align: right;"> Hospital Fee Total </th>
                      <th style="width: 35mm; font-weight: 700; text-align: right;"> Doctor Fee Total </th>
                      <th style="width: 35mm; font-weight: 700; text-align: right;"> Discount Total </th>
                      <th style="width: 35mm; font-weight: 700; text-align: right;"> Net Total </th>
                    </tr>
                  </thead>
                  <tbody>
                    <!-- TODO(widget): ui:repeat bound to opdReportController.billItemReportBundle.paymentMethodGroups.entrySet not emitted: repeat_source_unproven -->
                  </tbody>
                </table>
              </div>
              Payment Details
              <div>
                <table>
                  <thead>
                    <tr>
                      <th style="width: 25mm; font-weight: 700;"> Bill No </th>
                      <th style="width: 20mm; font-weight: 700; text-align: left;"> Bill Time </th>
                      <th style="width: 30mm; font-weight: 700; text-align: left;"> Patient Name </th>
                      <th style="width: 30mm; font-weight: 700; text-align: left;"> Item Name </th>
                      <th style="width: 25mm; font-weight: 700; text-align: left;"> Doctor Name </th>
                      <th style="width: 14mm; font-weight: 700; text-align: left;"> Type </th>
                      <th style="width: 16mm; font-weight: 700; text-align: right;"> Hos. Fee </th>
                      <th style="width: 16mm; font-weight: 700; text-align: right;"> Doc. Fee </th>
                      <th style="width: 15mm; font-weight: 700; text-align: right;"> Disc. </th>
                      <th style="width: 18mm; font-weight: 700; text-align: right;"> Net Total </th>
                    </tr>
                  </thead>
                  <tbody>
                    <!-- TODO(widget): ui:repeat bound to opdReportController.billItemReportBundle.nestedPaymentMethodGroups.entrySet not emitted: repeat_source_unproven -->
                    <tr class="grand-total">
                      <td colspan="6" class="text-end"> GRAND TOTAL </td>
                      <td class="text-end"> {{ opdReportController.billItemReportBundle?.grandHospitalFeeTotal }} </td>
                      <td class="text-end"> {{ opdReportController.billItemReportBundle?.grandStaffFeeTotal }} </td>
                      <td class="text-end"> {{ opdReportController.billItemReportBundle?.grandDiscountTotal }} </td>
                      <td class="text-end"> {{ opdReportController.billItemReportBundle?.grandTotal }} </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/bill-item-report" [queryParams]="conversation.carried()">bill-item-report</button>
    </form>
  `,
})
export class BillItemReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected opdReportController: { fromDate: string | null; toDate: string | null; billItemReportBundle: OpdReportControllerBillItemReportBundleView | null } = { fromDate: null, toDate: null, billItemReportBundle: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-summary-reports-bill-item-report-print-xhtml');
    this.opdReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('opdReportController.fromDate', error); },
    });
    this.opdReportControllerApi.getToDate().subscribe({
      next: (value) => { this.opdReportController.toDate = value;  },
      error: (error: unknown) => { console.error('opdReportController.toDate', error); },
    });
    this.opdReportControllerApi.getBillItemReportBundle().subscribe({
      next: (value) => { this.opdReportController.billItemReportBundle = value;  },
      error: (error: unknown) => { console.error('opdReportController.billItemReportBundle', error); },
    });
  }
}
