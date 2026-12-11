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
import { ServiceSummeryApi } from '../api/service-summery.api';
import { ServiceSummeryStaffWelfarePaymentsView } from '../api/models';

@Component({
  selector: 'app-report-opd-pharmacy-staff-welfare-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Staff Welfare Report </div>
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
                  <th style="width: 7mm; font-weight: 700;"> No </th>
                  <th style="width: 25mm;font-weight: 700;"> Bill No </th>
                  <th style="width: 25mm; font-weight: 700; text-align: left;"> Staff Code </th>
                  <th style="width: 50mm; font-weight: 700; text-align: left;"> Staff Name </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Date </th>
                  <th style="width: 30mm; font-weight: 700; text-align: right;"> Total Amount </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Discount </th>
                  <th style="width: 30mm; font-weight: 700; text-align: right;"> Net Amount </th>
                </tr>
              </thead>
              <tbody>
                @for (p of serviceSummery.staffWelfarePayments; track $index) {
                  <tr>
                    <td style="width: 8mm;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td style="width: 25mm; text-align: left;"> {{ p.billDeptId }} </td>
                    <td style="width: 25mm; text-align: left;"> {{ p.staffEpfNo }} </td>
                    <td style="width: 50mm; text-align: right;"> {{ p.staffNameWithTitle }} </td>
                    <td style="width: 17mm; text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td style="width: 30mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="width: 30mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="5" style="margin-left: 1mm;"> Total </td>
                  <td style="width: 30mm; text-align: right;">
                    <span>{{ displayValues.totalBill }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.discountBill }}</span>
                  </td>
                  <td style="width: 30mm; text-align: right;">
                    <span>{{ displayValues.netTotalBill }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/report-opd-pharmacy-staff-welfare">report-opd-pharmacy-staff-welfare</button>
    </form>
  `,
})
export class ReportOpdPharmacyStaffWelfarePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalBill: number; discountBill: number; netTotalBill: number } = { fromDate: '', toDate: '', totalBill: 0, discountBill: 0, netTotalBill: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; totalBill: number | null; discountBill: number | null; netTotalBill: number | null; staffWelfarePayments: ServiceSummeryStaffWelfarePaymentsView[] } = { fromDate: null, toDate: null, totalBill: null, discountBill: null, netTotalBill: null, staffWelfarePayments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly serviceSummeryApi: ServiceSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-opd-pharmacy-staff-welfare-print-xhtml');
    this.serviceSummeryApi.getFromDate().subscribe({
      next: (value) => { this.serviceSummery.fromDate = value;  },
      error: (error: unknown) => { console.error('serviceSummery.fromDate', error); },
    });
    this.serviceSummeryApi.getToDate().subscribe({
      next: (value) => { this.serviceSummery.toDate = value;  },
      error: (error: unknown) => { console.error('serviceSummery.toDate', error); },
    });
    this.serviceSummeryApi.getTotalBill().subscribe({
      next: (value) => { this.serviceSummery.totalBill = value;  },
      error: (error: unknown) => { console.error('serviceSummery.totalBill', error); },
    });
    this.serviceSummeryApi.getDiscountBill().subscribe({
      next: (value) => { this.serviceSummery.discountBill = value;  },
      error: (error: unknown) => { console.error('serviceSummery.discountBill', error); },
    });
    this.serviceSummeryApi.getNetTotalBill().subscribe({
      next: (value) => { this.serviceSummery.netTotalBill = value;  },
      error: (error: unknown) => { console.error('serviceSummery.netTotalBill', error); },
    });
    this.serviceSummeryApi.getStaffWelfarePayments().subscribe({
      next: (value) => { this.serviceSummery.staffWelfarePayments = value;  },
      error: (error: unknown) => { console.error('serviceSummery.staffWelfarePayments', error); },
    });
  }
}
