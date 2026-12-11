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
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportGrnTotalView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-detail-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;margin-bottom: 5px;"> <!-- TODO(widget): output bound to commonReport.department.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> GRN Detailed Report -  <!-- TODO(widget): output bound to commonReport.department.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              From Date -
              <span>{{ displayValues.fromDate }}</span>
              To Date -
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div style="margin-bottom: 5mm">
            <div class="d-flex justify-content-center text-5 gap-2" style="float: left"> GRN </div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="text-align: center;">GRN No</th>
                  <th style="text-align: center;">Created At</th>
                  <th style="text-align: center;">Supplier Name</th>
                  <th style="text-align: center;">PO No</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Cash</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Credit</th>
                  <th style="width:25mm; text-align: right;">Sale Value Cash</th>
                  <th style="width:25mm; text-align: right;">Sale Value Credit</th>
                  <th style="text-align: center;">Remark</th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to commonReport.grnBilled.bills not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" style="text-align: left; font-weight: 700;"> Totals : </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.cash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.credit }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCredit }}</span>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div style="margin-bottom: 5mm">
            <div class="d-flex justify-content-center text-5 gap-2" style="float: left"> Cancelled GRN </div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="text-align: center;">Cancelled NO</th>
                  <th style="text-align: center;">Cancelled At</th>
                  <th style="text-align: center;">Supplier Name</th>
                  <th style="text-align: center;">GRN No</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Cash</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Credit</th>
                  <th style="width:25mm; text-align: right;">Sale Value Cash</th>
                  <th style="width:25mm; text-align: right;">Sale Value Credit</th>
                  <th style="text-align: center;">Comment</th>
                </tr>
              </thead>
              <tbody>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to commonReport.grnCancelled.bills not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" style="text-align: left; font-weight: 700;"> Totals : </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.cash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.credit }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCredit }}</span>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div style="margin-bottom: 5mm">
            <div class="d-flex justify-content-center text-5 gap-2" style="float: left"> Returned GRN </div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="text-align: center;">Returned No</th>
                  <th style="text-align: center;">Returned At</th>
                  <th style="text-align: center;">Supplier Name</th>
                  <th style="text-align: center;">GRN No</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Cash</th>
                  <th style="width:25mm; text-align: right;">Purchase Value Credit</th>
                  <th style="width:25mm; text-align: right;">Sale Value Cash</th>
                  <th style="width:25mm; text-align: right;">Sale Value Credit</th>
                  <th style="text-align: center;">Remark</th>
                </tr>
              </thead>
              <tbody>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to commonReport.grnReturn.bills not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" style="text-align: left; font-weight: 700;"> Totals : </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.cash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.credit }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCash }}</span>
                  </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.saleCredit }}</span>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div>
            <div class="d-flex justify-content-center text-5 gap-2" style="float: left"> Summary </div>
            <table style="width: 100%; border-collapse: collapse;">
              <tbody>
                @for (a of commonReport.grnTotal; track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right; font-weight: bold;">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right; font-weight: bold;">
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-report-grn-detail">pharmacy-report-grn-detail</button>
    </form>
  `,
})
export class PharmacyReportGrnDetailPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; cash: number; credit: number; saleCash: number; saleCredit: number } = { fromDate: '', toDate: '', cash: 0, credit: 0, saleCash: 0, saleCredit: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; grnTotal: CommonReportGrnTotalView[] } = { fromDate: null, toDate: null, grnTotal: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-grn-detail-print-xhtml');
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value;  },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value;  },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getGrnTotal().subscribe({
      next: (value) => { this.commonReport.grnTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.grnTotal', error); },
    });
  }
}
