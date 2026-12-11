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
import { HrReportControllerSalaryGeneratedStaffsView, HrReportControllerSalaryNotGeneratedStaffsView } from '../api/models';

@Component({
  selector: 'app-hr-report-staff-salary-generate-or-not',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createStaffSalaryGenereateOrNotStaffTable()" data-legacy-body>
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
          <p class="page-title">Staff Salary Generate Or Not Report</p>
          <p class="page-subtitle">Shows which staff have and have not had salary generated for the selected cycle</p>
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
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <div class="report-section">
              <p class="report-section-title not-generated"> Salary not generated </p>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.roster.name not emitted: endpoint_not_available -->
            </div>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Roster</th>
                  <th>Grade</th>
                  <th>Category</th>
                  <th>Designation</th>
                </tr>
              </thead>
              <tbody>
                @for (s of hrReportController.salaryNotGeneratedStaffs; track $index) {
                  <tr>
                    <td>
                        {{ $index + 1 }}
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryNotGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryNotGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryNotGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryNotGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryNotGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <div class="section-divider"></div>
            <div class="report-section">
              <p class="report-section-title generated"> Salary generated </p>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): output bound to hrReportController.reportKeyWord.roster.name not emitted: endpoint_not_available -->
            </div>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Roster</th>
                  <th>Grade</th>
                  <th>Category</th>
                  <th>Designation</th>
                </tr>
              </thead>
              <tbody>
                @for (s of hrReportController.salaryGeneratedStaffs; track $index) {
                  <tr>
                    <td>
                        {{ $index + 1 }}
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.salaryGeneratedStaffs not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <!-- TODO(widget): p:dataTable facet table:footer not emitted: table_facet_not_carried (content_unproven) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffSalaryGenerateOrNotComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    blocked: [false],
    hold: [false],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { blocked: boolean | null; hold: boolean | null; salaryNotGeneratedStaffs: HrReportControllerSalaryNotGeneratedStaffsView[]; salaryGeneratedStaffs: HrReportControllerSalaryGeneratedStaffsView[] } = { blocked: null, hold: null, salaryNotGeneratedStaffs: [], salaryGeneratedStaffs: [] };

  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-salary-generate-or-not-xhtml');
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
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.hrReportControllerApi.getSalaryNotGeneratedStaffs().subscribe({
      next: (value) => { this.hrReportController.salaryNotGeneratedStaffs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.salaryNotGeneratedStaffs', error); },
    });
    this.hrReportControllerApi.getSalaryGeneratedStaffs().subscribe({
      next: (value) => { this.hrReportController.salaryGeneratedStaffs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.salaryGeneratedStaffs', error); },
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

  protected createStaffSalaryGenereateOrNotStaffTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: hrReportController.createStaffSalaryGenereateOrNotStaffTable
    // business logic not yet extracted for createStaffSalaryGenereateOrNotStaffTable — see eir::uir's module docs
    console.warn("createStaffSalaryGenereateOrNotStaffTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
