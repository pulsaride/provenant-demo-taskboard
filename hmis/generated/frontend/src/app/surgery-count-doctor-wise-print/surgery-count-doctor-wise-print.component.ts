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
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-surgery-count-doctor-wise-print',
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
        <!-- TODO(ui_text): html_element_not_carried:script -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="text-center" style="font-weight:700; font-size:18px;"> Surgery Count Report - Doctor Wise </div>
          <div class="text-center" style="font-size:11px; margin-top:5px;">
            From Date :
            <span>{{ displayValues.fromYearStartDate }}</span>
            | To Date :
            <span>{{ displayValues.toYearEndDate }}</span>
            | Speciality :
            <!-- TODO(ui_text): text_expression_not_carried -->
          </div>
          <div class="text-center" style="font-size:11px; margin-top:5px;">
            Year :
            <span>{{ displayValues.selectedYear }}</span>
          </div>
          <table style="margin-top:10px;">
            <thead>
              <tr>
                <th style="width:18%;">Doctor Name</th>
                <th style="width:12%;">Speciality</th>
                <th>Jan</th>
                <th>Feb</th>
                <th>Mar</th>
                <th>Apr</th>
                <th>May</th>
                <th>Jun</th>
                <th>Jul</th>
                <th>Aug</th>
                <th>Sep</th>
                <th>Oct</th>
                <th>Nov</th>
                <th>Dec</th>
                <th style="width:6%;">Total</th>
              </tr>
            </thead>
            <tbody>
      <!-- TODO(widget): ui:repeat bound to inwardReportController.billList not emitted: endpoint_not_available -->
            </tbody>
          </table>
          <div class="ui-panel" style="margin-top:15px;">
            <div class="ui-panel-titlebar"><span class="ui-panel-title">Surgery Count Visual Reports</span></div>
            <div class="ui-panel-content">
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Specialty Wise Surgery Trend</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(widget): p:chart bound to specialtyLineChartModel not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Specialty Wise Surgery Count</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(widget): p:chart bound to specialtyBarChartModel not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Doctor Wise Surgery Trend</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(widget): p:chart bound to lineChartModel not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Doctor Wise Surgery Count</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(widget): p:chart bound to barChartModel not emitted: widget_not_proven -->
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/surgery-count-doctor-wise">surgery-count-doctor-wise</button>
    </form>
  `,
})
export class SurgeryCountDoctorWisePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromYearStartDate: string; toYearEndDate: string; selectedYear: number } = { fromYearStartDate: '', toYearEndDate: '', selectedYear: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; specialtyLineChartModel: string | null; specialtyBarChartModel: string | null; lineChartModel: string | null; barChartModel: string | null } = { fromYearStartDate: null, toYearEndDate: null, specialtyLineChartModel: null, specialtyBarChartModel: null, lineChartModel: null, barChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-management-reports-surgery-count-doctor-wise-print-xhtml');
    this.inwardReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.inwardReportController.fromYearStartDate = value;  },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value;  },
      error: (error: unknown) => { console.error('inwardReportController.toYearEndDate', error); },
    });
    this.inwardReportControllerApi.getSpecialtyLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyLineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyLineChartModel', error); },
    });
    this.inwardReportControllerApi.getSpecialtyBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyBarChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyBarChartModel', error); },
    });
    this.inwardReportControllerApi.getLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.lineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.lineChartModel', error); },
    });
    this.inwardReportControllerApi.getBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.barChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.barChartModel', error); },
    });
  }
}
