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
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';
import { SalaryCycleControllerFillStaffPayRollRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-staff-payroll-data-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillStaffPayRoll()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
            <label>Salary Cycle</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="current" formControlName="current">
              @for (item of salaryCyclesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to current not reproduced: child:p:column, filter, filterMatchMode, var -->
            <!-- TODO(ui_text): text_expression_not_carried -->
            <!-- TODO(ui_text): text_expression_not_carried -->
            <!-- TODO(ui_text): text_expression_not_carried -->
            <label>Institution</label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
            <label>Department : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
            <label>Employee : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
            <label>Staff Category : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
            <label>Staff Designation : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
            <label>Staff Roster : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="submit" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to salaryCycleController.staffSalarys not emitted: table_attributes_unsupported (columns) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffPayrollDataTableComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected salaryCycleController: { salaryCycles: Record<string, string>[]; basicVal: number | null; brVal: number | null; mercAll: number | null; poyaAll: number | null; dayOffAll: number | null; adjstBasic: number | null; tranGrossSal: number | null; noPayBasic: number | null; epfDeduct: number | null; adjustAll: number | null; noPayValAll: number | null; transTotAll: number | null; epfStaffVal: number | null; transTotDeduct: number | null; transNetSal: number | null; epfComVal: number | null; etfComVal: number | null } = { salaryCycles: [], basicVal: null, brVal: null, mercAll: null, poyaAll: null, dayOffAll: null, adjstBasic: null, tranGrossSal: null, noPayBasic: null, epfDeduct: null, adjustAll: null, noPayValAll: null, transTotAll: null, epfStaffVal: null, transTotDeduct: null, transNetSal: null, epfComVal: null, etfComVal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_payroll_data_table.xhtml@2706)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-payroll-data-table-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getBasicVal().subscribe({
      next: (value) => { this.salaryCycleController.basicVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.basicVal', error); },
    });
    this.salaryCycleControllerApi.getBrVal().subscribe({
      next: (value) => { this.salaryCycleController.brVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.brVal', error); },
    });
    this.salaryCycleControllerApi.getMercAll().subscribe({
      next: (value) => { this.salaryCycleController.mercAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.mercAll', error); },
    });
    this.salaryCycleControllerApi.getPoyaAll().subscribe({
      next: (value) => { this.salaryCycleController.poyaAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.poyaAll', error); },
    });
    this.salaryCycleControllerApi.getDayOffAll().subscribe({
      next: (value) => { this.salaryCycleController.dayOffAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.dayOffAll', error); },
    });
    this.salaryCycleControllerApi.getAdjstBasic().subscribe({
      next: (value) => { this.salaryCycleController.adjstBasic = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjstBasic', error); },
    });
    this.salaryCycleControllerApi.getTranGrossSal().subscribe({
      next: (value) => { this.salaryCycleController.tranGrossSal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.tranGrossSal', error); },
    });
    this.salaryCycleControllerApi.getNoPayBasic().subscribe({
      next: (value) => { this.salaryCycleController.noPayBasic = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.noPayBasic', error); },
    });
    this.salaryCycleControllerApi.getEpfDeduct().subscribe({
      next: (value) => { this.salaryCycleController.epfDeduct = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfDeduct', error); },
    });
    this.salaryCycleControllerApi.getAdjustAll().subscribe({
      next: (value) => { this.salaryCycleController.adjustAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjustAll', error); },
    });
    this.salaryCycleControllerApi.getNoPayValAll().subscribe({
      next: (value) => { this.salaryCycleController.noPayValAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.noPayValAll', error); },
    });
    this.salaryCycleControllerApi.getTransTotAll().subscribe({
      next: (value) => { this.salaryCycleController.transTotAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.transTotAll', error); },
    });
    this.salaryCycleControllerApi.getEpfStaffVal().subscribe({
      next: (value) => { this.salaryCycleController.epfStaffVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfStaffVal', error); },
    });
    this.salaryCycleControllerApi.getTransTotDeduct().subscribe({
      next: (value) => { this.salaryCycleController.transTotDeduct = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.transTotDeduct', error); },
    });
    this.salaryCycleControllerApi.getTransNetSal().subscribe({
      next: (value) => { this.salaryCycleController.transNetSal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.transNetSal', error); },
    });
    this.salaryCycleControllerApi.getEpfComVal().subscribe({
      next: (value) => { this.salaryCycleController.epfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfComVal', error); },
    });
    this.salaryCycleControllerApi.getEtfComVal().subscribe({
      next: (value) => { this.salaryCycleController.etfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.etfComVal', error); },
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

  protected fillStaffPayRoll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffPayRollRequest;
    this.salaryCycleControllerApi.fillStaffPayRoll(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRoll', error);
        this.submitting.set(false);
      },
    });
  }
}
