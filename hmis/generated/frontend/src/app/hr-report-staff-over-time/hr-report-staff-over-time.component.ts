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
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';

@Component({
  selector: 'app-hr-report-staff-over-time',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createStaffSalary()" data-legacy-body>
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
          <p class="page-title">Staff over time</p>
          <p class="page-subtitle">Filter by cycle, department, employee or category and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="salaryCycle" class="field-label">Salary cycle</label>
                  <select id="salaryCycle" formControlName="salaryCycle">
                    @for (item of salaryCyclesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to salaryCycle not reproduced: appendTo, autoWidth, child:p:column, var -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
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
                <div class="field-group">
                  <label class="field-label">Options</label>
                  <div class="checkbox-row">
                    <div class="checkbox-group">
                      <label for="blocked" class="field-label">Blocked</label>
                      <input id="blocked" type="checkbox" formControlName="blocked" />
                    </div>
                    <div class="checkbox-group">
                      <label for="hold" class="field-label">Hold</label>
                      <input id="hold" type="checkbox" formControlName="hold" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="controls-actions">
                <button type="submit" class="btn-action" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap">
                <span class="report-title-label">Staff over time</span>
                &ngsp;
                <span class="report-cycle-label"> <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.name not emitted: endpoint_not_available --> </span>
                <p class="report-meta"> OT cycle: <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.workedFromDate not emitted: endpoint_not_available --> — <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.workedToDate not emitted: endpoint_not_available --> </p>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): output bound to hrReportController.reportKeyWord.roster.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffSalarys not emitted: table_attributes_unsupported (column:rendered) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffOverTimeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    blocked: [false],
    hold: [false],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { blocked: boolean | null; hold: boolean | null; totalOvertimeMinit: number | null; totalExtraDutyNormalMinute: number | null; totalRatePerMinut: number | null; totalOtValue: number | null; totalPhOtMin: number | null; totalRatePerMinutPhOt: number | null; totalPhOtValue: number | null; totalOffDayOtMin: number | null; totalOffdyOtValue: number | null; totalValue: number | null } = { blocked: null, hold: null, totalOvertimeMinit: null, totalExtraDutyNormalMinute: null, totalRatePerMinut: null, totalOtValue: null, totalPhOtMin: null, totalRatePerMinutPhOt: null, totalPhOtValue: null, totalOffDayOtMin: null, totalOffdyOtValue: null, totalValue: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_over_time.xhtml@11230)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-over-time-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.hrReportControllerApi.getBlocked().subscribe({
      next: (value) => { this.hrReportController.blocked = value; /* TODO(read): scalar_control_not_proven: hrReportController.blocked */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.blocked', error); },
    });
    this.hrReportControllerApi.getHold().subscribe({
      next: (value) => { this.hrReportController.hold = value; /* TODO(read): scalar_control_not_proven: hrReportController.hold */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.hold', error); },
    });
    this.hrReportControllerApi.getTotalOvertimeMinit().subscribe({
      next: (value) => { this.hrReportController.totalOvertimeMinit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalOvertimeMinit', error); },
    });
    this.hrReportControllerApi.getTotalExtraDutyNormalMinute().subscribe({
      next: (value) => { this.hrReportController.totalExtraDutyNormalMinute = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalExtraDutyNormalMinute', error); },
    });
    this.hrReportControllerApi.getTotalRatePerMinut().subscribe({
      next: (value) => { this.hrReportController.totalRatePerMinut = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalRatePerMinut', error); },
    });
    this.hrReportControllerApi.getTotalOtValue().subscribe({
      next: (value) => { this.hrReportController.totalOtValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalOtValue', error); },
    });
    this.hrReportControllerApi.getTotalPhOtMin().subscribe({
      next: (value) => { this.hrReportController.totalPhOtMin = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalPhOtMin', error); },
    });
    this.hrReportControllerApi.getTotalRatePerMinutPhOt().subscribe({
      next: (value) => { this.hrReportController.totalRatePerMinutPhOt = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalRatePerMinutPhOt', error); },
    });
    this.hrReportControllerApi.getTotalPhOtValue().subscribe({
      next: (value) => { this.hrReportController.totalPhOtValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalPhOtValue', error); },
    });
    this.hrReportControllerApi.getTotalOffDayOtMin().subscribe({
      next: (value) => { this.hrReportController.totalOffDayOtMin = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalOffDayOtMin', error); },
    });
    this.hrReportControllerApi.getTotalOffdyOtValue().subscribe({
      next: (value) => { this.hrReportController.totalOffdyOtValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalOffdyOtValue', error); },
    });
    this.hrReportControllerApi.getTotalValue().subscribe({
      next: (value) => { this.hrReportController.totalValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totalValue', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('salaryCycle', this.salaryCyclesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createStaffSalary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: hrReportController.createStaffSalary
    // business logic not yet extracted for createStaffSalary — see eir::uir's module docs
    console.warn("createStaffSalary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
