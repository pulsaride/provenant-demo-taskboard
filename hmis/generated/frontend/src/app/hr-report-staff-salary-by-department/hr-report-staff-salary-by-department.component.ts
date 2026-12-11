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
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';
import { SalaryCycleControllerFillStaffSalaryByDepartmentRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-staff-salary-by-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillStaffSalaryByDepartment()" data-legacy-body>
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
          <p class="page-title">Staff salary summary by department</p>
          <p class="page-subtitle">Select a salary cycle and process to generate the report</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="field-group">
                <label for="current" class="field-label">Salary cycle</label>
                <select id="current" formControlName="current">
                  @for (item of salaryCyclesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to current not reproduced: child:p:column, filter, filterMatchMode, var -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): text_expression_not_carried -->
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
              <div class="report-header-wrap"><span class="report-inst-name"> <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available --> </span>&ngsp;<span class="report-title-label">Staff salary summary by department</span>&ngsp;<span class="report-cycle-label"> <!-- TODO(widget): output bound to salaryCycleController.current.name not emitted: endpoint_not_available --> </span></div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to salaryCycleController.salaryByDepartments not emitted: endpoint_not_available -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffSalaryByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[]; basicValueTotal: number | null; overTimeValueTotal: number | null; extraDutyValueTotal: number | null; noPayValueTotal: number | null; holyDayAllowancesTotal: number | null; dayOffValueTotal: number | null; additionalComponentTotal: number | null; deductionalComponentTotal: number | null; adjustmentToBasicTotal: number | null; adjustmentToAllowancesTotal: number | null; epfStaffValueTotal: number | null; epfCompanyValueTotal: number | null; etfStaffValueTotal: number | null; etfCompanValueTotal: number | null } = { salaryCycles: [], basicValueTotal: null, overTimeValueTotal: null, extraDutyValueTotal: null, noPayValueTotal: null, holyDayAllowancesTotal: null, dayOffValueTotal: null, additionalComponentTotal: null, deductionalComponentTotal: null, adjustmentToBasicTotal: null, adjustmentToAllowancesTotal: null, epfStaffValueTotal: null, epfCompanyValueTotal: null, etfStaffValueTotal: null, etfCompanValueTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_salary_by_department.xhtml@7959)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-salary-by-department-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getBasicValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.basicValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.basicValueTotal', error); },
    });
    this.salaryCycleControllerApi.getOverTimeValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.overTimeValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.overTimeValueTotal', error); },
    });
    this.salaryCycleControllerApi.getExtraDutyValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.extraDutyValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.extraDutyValueTotal', error); },
    });
    this.salaryCycleControllerApi.getNoPayValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.noPayValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.noPayValueTotal', error); },
    });
    this.salaryCycleControllerApi.getHolyDayAllowancesTotal().subscribe({
      next: (value) => { this.salaryCycleController.holyDayAllowancesTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.holyDayAllowancesTotal', error); },
    });
    this.salaryCycleControllerApi.getDayOffValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.dayOffValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.dayOffValueTotal', error); },
    });
    this.salaryCycleControllerApi.getAdditionalComponentTotal().subscribe({
      next: (value) => { this.salaryCycleController.additionalComponentTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.additionalComponentTotal', error); },
    });
    this.salaryCycleControllerApi.getDeductionalComponentTotal().subscribe({
      next: (value) => { this.salaryCycleController.deductionalComponentTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.deductionalComponentTotal', error); },
    });
    this.salaryCycleControllerApi.getAdjustmentToBasicTotal().subscribe({
      next: (value) => { this.salaryCycleController.adjustmentToBasicTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjustmentToBasicTotal', error); },
    });
    this.salaryCycleControllerApi.getAdjustmentToAllowancesTotal().subscribe({
      next: (value) => { this.salaryCycleController.adjustmentToAllowancesTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjustmentToAllowancesTotal', error); },
    });
    this.salaryCycleControllerApi.getEpfStaffValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.epfStaffValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfStaffValueTotal', error); },
    });
    this.salaryCycleControllerApi.getEpfCompanyValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.epfCompanyValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfCompanyValueTotal', error); },
    });
    this.salaryCycleControllerApi.getEtfStaffValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.etfStaffValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.etfStaffValueTotal', error); },
    });
    this.salaryCycleControllerApi.getEtfCompanValueTotal().subscribe({
      next: (value) => { this.salaryCycleController.etfCompanValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.etfCompanValueTotal', error); },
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
    this.defaultFirstOption('current', this.salaryCyclesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillStaffSalaryByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffSalaryByDepartmentRequest;
    this.salaryCycleControllerApi.fillStaffSalaryByDepartment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffSalaryByDepartment', error);
        this.submitting.set(false);
      },
    });
  }
}
