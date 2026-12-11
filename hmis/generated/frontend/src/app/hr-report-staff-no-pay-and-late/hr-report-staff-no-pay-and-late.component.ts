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
  selector: 'app-hr-report-staff-no-pay-and-late',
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
          <p class="page-title">No Pay and Salary Allowance Report</p>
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
              <div class="report-header-wrap"><span class="report-title-label">No Pay and Late No Pay Report</span>&ngsp;<span class="report-cycle-label"> <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.name not emitted: endpoint_not_available --> </span><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available --> </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffSalarys not emitted: endpoint_not_available -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffNoPayAndLateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { merchantileAllowanceValueTotal: number | null; merchantileCountTotal: number | null; poyaAllowanceValueTotal: number | null; poyaCountTotal: number | null; totaldayOffAllowance: number | null; totaldayOffCount: number | null; noPayValueBasicTotal: number | null; noPayValueAllowanceTotal: number | null; lateNoPayCountTotal: number | null; noPayCountTotal: number | null } = { merchantileAllowanceValueTotal: null, merchantileCountTotal: null, poyaAllowanceValueTotal: null, poyaCountTotal: null, totaldayOffAllowance: null, totaldayOffCount: null, noPayValueBasicTotal: null, noPayValueAllowanceTotal: null, lateNoPayCountTotal: null, noPayCountTotal: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_no_pay_and_late.xhtml@9740)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-no-pay-and-late-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.hrReportControllerApi.getMerchantileAllowanceValueTotal().subscribe({
      next: (value) => { this.hrReportController.merchantileAllowanceValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.merchantileAllowanceValueTotal', error); },
    });
    this.hrReportControllerApi.getMerchantileCountTotal().subscribe({
      next: (value) => { this.hrReportController.merchantileCountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.merchantileCountTotal', error); },
    });
    this.hrReportControllerApi.getPoyaAllowanceValueTotal().subscribe({
      next: (value) => { this.hrReportController.poyaAllowanceValueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.poyaAllowanceValueTotal', error); },
    });
    this.hrReportControllerApi.getPoyaCountTotal().subscribe({
      next: (value) => { this.hrReportController.poyaCountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.poyaCountTotal', error); },
    });
    this.hrReportControllerApi.getTotaldayOffAllowance().subscribe({
      next: (value) => { this.hrReportController.totaldayOffAllowance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totaldayOffAllowance', error); },
    });
    this.hrReportControllerApi.getTotaldayOffCount().subscribe({
      next: (value) => { this.hrReportController.totaldayOffCount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.totaldayOffCount', error); },
    });
    this.hrReportControllerApi.getNoPayValueBasicTotal().subscribe({
      next: (value) => { this.hrReportController.noPayValueBasicTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.noPayValueBasicTotal', error); },
    });
    this.hrReportControllerApi.getNoPayValueAllowanceTotal().subscribe({
      next: (value) => { this.hrReportController.noPayValueAllowanceTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.noPayValueAllowanceTotal', error); },
    });
    this.hrReportControllerApi.getLateNoPayCountTotal().subscribe({
      next: (value) => { this.hrReportController.lateNoPayCountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.lateNoPayCountTotal', error); },
    });
    this.hrReportControllerApi.getNoPayCountTotal().subscribe({
      next: (value) => { this.hrReportController.noPayCountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.noPayCountTotal', error); },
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
