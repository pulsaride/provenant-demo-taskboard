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
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-test-wise-count-report-view',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Test Wise Count Report Print <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            <div class="d-flex justify-content-center mt-2" style="font-size:12px; flex-wrap:wrap; gap:16px;">
              <div class="d-flex gap-2">
                From Date
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                To Date
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div class="d-flex gap-2"> Institution/Branch <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Site <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Department <!-- TODO(ui_text): text_expression_not_carried --></div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 7mm; font-weight: 700;"> No </th>
                  <th style="width: 25mm;font-weight: 700;"> Test Name </th>
                  <th style="width: 7mm; font-weight: 700; text-align: center;"> Count </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Hospital Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Professional Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Reagent Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> CC Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Other Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Net Hos. Fee </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Discount </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Total Amount </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to reportController.testWiseCounts not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2" style="width: 32mm; text-align: center; font-weight: bold;"> Total </td>
                  <td style="width: 7mm; text-align: right;">
                    <span>{{ displayValues.totalCount }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalHosFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalProFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalReagentFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalCCFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalAdditionalFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalNetHosFee }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalDiscount }}</span>
                  </td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.totalNetTotal }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/test-wise-count-report" [queryParams]="conversation.carried()">test-wise-count-report</button>
    </form>
  `,
})
export class TestWiseCountReportViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalCount: number; totalHosFee: number; totalProFee: number; totalReagentFee: number; totalCCFee: number; totalAdditionalFee: number; totalNetHosFee: number; totalDiscount: number; totalNetTotal: number } = { fromDate: '', toDate: '', totalCount: 0, totalHosFee: 0, totalProFee: 0, totalReagentFee: 0, totalCCFee: 0, totalAdditionalFee: 0, totalNetHosFee: 0, totalDiscount: 0, totalNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportController: { fromDate: string | null; toDate: string | null; totalCount: number | null; totalHosFee: number | null; totalProFee: number | null; totalReagentFee: number | null; totalCCFee: number | null; totalAdditionalFee: number | null; totalNetHosFee: number | null; totalDiscount: number | null; totalNetTotal: number | null } = { fromDate: null, toDate: null, totalCount: null, totalHosFee: null, totalProFee: null, totalReagentFee: null, totalCCFee: null, totalAdditionalFee: null, totalNetHosFee: null, totalDiscount: null, totalNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-lab-test-wise-count-report-view-xhtml');
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value;  },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value;  },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getTotalCount().subscribe({
      next: (value) => { this.reportController.totalCount = value;  },
      error: (error: unknown) => { console.error('reportController.totalCount', error); },
    });
    this.reportControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.reportController.totalHosFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalHosFee', error); },
    });
    this.reportControllerApi.getTotalProFee().subscribe({
      next: (value) => { this.reportController.totalProFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalProFee', error); },
    });
    this.reportControllerApi.getTotalReagentFee().subscribe({
      next: (value) => { this.reportController.totalReagentFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalReagentFee', error); },
    });
    this.reportControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.reportController.totalCCFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalCCFee', error); },
    });
    this.reportControllerApi.getTotalAdditionalFee().subscribe({
      next: (value) => { this.reportController.totalAdditionalFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalAdditionalFee', error); },
    });
    this.reportControllerApi.getTotalNetHosFee().subscribe({
      next: (value) => { this.reportController.totalNetHosFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetHosFee', error); },
    });
    this.reportControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.reportController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('reportController.totalDiscount', error); },
    });
    this.reportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.reportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetTotal', error); },
    });
  }
}
