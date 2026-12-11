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
import { ReportControllerReportListView } from '../api/models';

@Component({
  selector: 'app-test-count-view',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Test Count Report <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            <div class="d-flex justify-content-center mt-2" style="font-size:12px; flex-wrap:wrap; gap:16px;">
              <div class="d-flex gap-2">
                From Date
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                To Date
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div class="d-flex gap-2"> Analyzer <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Institution <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Site <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Department <!-- TODO(ui_text): text_expression_not_carried --></div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700;"> Test Name </th>
                  <th style="font-weight: 700; text-align: right;"> Test Count </th>
                </tr>
              </thead>
              <tbody>
                @for (catReport of reportController.reportList; track $index) {
                  <tr style="background-color: #dcdcdc;">
                    <td colspan="2" style="font-weight: 700; margin-left: 1mm;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  @for (item of catReport.items; track $index) {
                    <tr>
                      <td style="padding-left: 6mm;"> {{ item.testName }} </td>
                      <td style="text-align: right;"> {{ item.testCount }} </td>
                    </tr>
                  }
                }
              </tbody>
              <tfoot>
                <tr>
                  <td style="font-weight: 700; margin-left: 1mm;"> Grand Total: </td>
                  <td style="font-weight: 700; text-align: right;">
                    <span>{{ displayValues.totalCount }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/test-count" [queryParams]="conversation.carried()">test-count</button>
    </form>
  `,
})
export class TestCountViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalCount: number } = { fromDate: '', toDate: '', totalCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportController: { fromDate: string | null; toDate: string | null; totalCount: number | null; reportList: ReportControllerReportListView[] } = { fromDate: null, toDate: null, totalCount: null, reportList: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-lab-test-count-view-xhtml');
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
    this.reportControllerApi.getReportList().subscribe({
      next: (value) => { this.reportController.reportList = value;  },
      error: (error: unknown) => { console.error('reportController.reportList', error); },
    });
  }
}
