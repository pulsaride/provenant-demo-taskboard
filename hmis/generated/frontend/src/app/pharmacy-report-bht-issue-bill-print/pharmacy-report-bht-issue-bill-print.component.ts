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
import { ReportsTransferApi } from '../api/reports-transfer.api';

@Component({
  selector: 'app-pharmacy-report-bht-issue-bill-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> BHT Pharmacy Issue Report <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to reportsTransfer.fromDepartment.name not emitted: endpoint_not_available --> </div>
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
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 7mm; font-weight: 700;"> BHT No </th>
                  <th style="width: 25mm;font-weight: 700;"> Bill No </th>
                  <th style="width: 67mm; font-weight: 700; text-align: left;"> Cancelled No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Date </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Gross Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Margin Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Discount Value </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center;"> Net Value </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to reportsTransfer.transferIssueDtos not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td style="width: 8mm;"></td>
                  <td style="width: 25mm; text-align: left;"></td>
                  <td style="width: 67mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalsValue }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.marginValue }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.discountsValue }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.netTotalValues }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-report-bht-issue-bill" [queryParams]="conversation.carried()">pharmacy-report-bht-issue-bill</button>
    </form>
  `,
})
export class PharmacyReportBhtIssueBillPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalsValue: number; marginValue: number; discountsValue: number; netTotalValues: number } = { fromDate: '', toDate: '', totalsValue: 0, marginValue: 0, discountsValue: 0, netTotalValues: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; totalsValue: number | null; marginValue: number | null; discountsValue: number | null; netTotalValues: number | null } = { fromDate: null, toDate: null, totalsValue: null, marginValue: null, discountsValue: null, netTotalValues: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-bht-issue-bill-print-xhtml');
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.reportsTransferApi.getTotalsValue().subscribe({
      next: (value) => { this.reportsTransfer.totalsValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.totalsValue', error); },
    });
    this.reportsTransferApi.getMarginValue().subscribe({
      next: (value) => { this.reportsTransfer.marginValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.marginValue', error); },
    });
    this.reportsTransferApi.getDiscountsValue().subscribe({
      next: (value) => { this.reportsTransfer.discountsValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.discountsValue', error); },
    });
    this.reportsTransferApi.getNetTotalValues().subscribe({
      next: (value) => { this.reportsTransfer.netTotalValues = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.netTotalValues', error); },
    });
  }
}
