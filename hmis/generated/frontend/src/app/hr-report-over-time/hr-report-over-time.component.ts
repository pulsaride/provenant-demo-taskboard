import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { DayType, HrReportControllerCreateStaffShiftOnlyOtRequest, HrReportControllerCreateStaffShiftRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-over-time',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Extra Duty Attendance Report</p>
          <p class="page-subtitle">Filter by date range, employee, department or day type and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="fromDate" class="field-label">From</label>
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label for="toDate" class="field-label">To</label>
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label class="field-label">Institution</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Department</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Employee</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff category</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff designation</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff roster</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
                </div>
                <div class="field-group-full">
                  <label class="field-label">Day type</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="dayTypesSelected" formControlName="dayTypesSelected" multiple>
                    <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to dayTypesSelected not reproduced: columns, layout -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createStaffShift()" [disabled]="submitting()">Process All</button>
                <button type="button" class="btn-action" (click)="createStaffShiftOnlyOt()" [disabled]="submitting()">Process Only Extra Duty</button>
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap">
                <span class="report-title-label">Extra Duty Attendance Report</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffShifts not emitted: table_attributes_unsupported (column:rendered) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportOverTimeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dayTypesSelected: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected enumController: { dayTypes: DayType[] } = { dayTypes: [] };

  protected hrReportController: { fromDate: string | null; toDate: string | null; dayTypesSelected: DayType[] } = { fromDate: null, toDate: null, dayTypesSelected: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-over-time-xhtml');
    this.hrReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.hrReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('hrReportController.fromDate', error); },
    });
    this.hrReportControllerApi.getToDate().subscribe({
      next: (value) => { this.hrReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('hrReportController.toDate', error); },
    });
    this.hrReportControllerApi.getDayTypesSelected().subscribe({
      next: (value) => { this.hrReportController.dayTypesSelected = value;  },
      error: (error: unknown) => { console.error('hrReportController.dayTypesSelected', error); },
    });
    this.enumControllerApi.getDayTypes().subscribe({
      next: (value) => { this.enumController.dayTypes = value;  },
      error: (error: unknown) => { console.error('enumController.dayTypes', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }

  protected createStaffShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as HrReportControllerCreateStaffShiftRequest;
    this.hrReportControllerApi.createStaffShift(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffShift', error);
        this.submitting.set(false);
      },
    });
  }

  protected createStaffShiftOnlyOt(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { dayTypesSelected: this.form.getRawValue().dayTypesSelected, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as HrReportControllerCreateStaffShiftOnlyOtRequest;
    this.hrReportControllerApi.createStaffShiftOnlyOt(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffShiftOnlyOt', error);
        this.submitting.set(false);
      },
    });
  }
}
