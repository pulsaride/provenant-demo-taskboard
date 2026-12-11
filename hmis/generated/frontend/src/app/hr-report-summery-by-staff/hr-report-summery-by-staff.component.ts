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
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';
import { HrReportControllerCreateStaffWrokedDetailRequest, HrReportControllerResetRequest, HrReportControllerStaffLeaveSystemView } from '../api/models';

@Component({
  selector: 'app-hr-report-summery-by-staff',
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
          <p class="page-title">Staff Shift Detail By Staff</p>
          <p class="page-subtitle">Select a salary cycle and staff member to view shift breakdown</p>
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
                  <!-- TODO(widget-attributes): attributes bound to salaryCycle not reproduced: appendTo, autoWidth, child:p:column, filter, filterMatchMode, var -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createStaffWrokedDetail()" [disabled]="submitting()">Process</button>
                <button type="button" class="btn-action" (click)="reset()" [disabled]="submitting()">Reset</button>
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap"><span class="report-title-label"> <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available --> </span>&ngsp;<span class="report-title-label"> Staff Shift Detail By Staff </span><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to hrReportController.salaryCycle.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available --> </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <p class="section-title">Worked normal days</p>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffShiftsNormal not emitted: endpoint_not_available -->
            <div class="section-divider"></div>
            <p class="section-title">Worked holiday days</p>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffShiftsHoliday not emitted: endpoint_not_available -->
            <div class="section-divider"></div>
            <p class="section-title">Worked day off days</p>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffShiftsDayOff not emitted: endpoint_not_available -->
            <div class="section-divider"></div>
            <p class="section-title">Extra duties</p>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffShiftExtraDuties not emitted: endpoint_not_available -->
            <div class="section-divider"></div>
            <p class="section-title">No pay — added by user</p>
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffLeavesNoPay not emitted: endpoint_not_available -->
            <div class="section-divider"></div>
            <p class="section-title">Late attendance leave</p>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Leave date</th>
                  <th>Leave type</th>
                  <th>Qty</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                @for (ss of hrReportController.staffLeaveSystem; track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.staffLeaveSystem not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.staffLeaveSystem not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.staffLeaveSystem not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.staffLeaveSystem not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to hrReportController.staffLeaveSystem not emitted: not_modelled_in_repeat -->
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
export class HrReportSummeryByStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { staffLeaveSystem: HrReportControllerStaffLeaveSystemView[] } = { staffLeaveSystem: [] };

  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-summery-by-staff-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.hrReportControllerApi.getStaffLeaveSystem().subscribe({
      next: (value) => { this.hrReportController.staffLeaveSystem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('hrReportController.staffLeaveSystem', error); },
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

  protected createStaffWrokedDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { salaryCycle: this.form.getRawValue().salaryCycle } as unknown as HrReportControllerCreateStaffWrokedDetailRequest;
    this.hrReportControllerApi.createStaffWrokedDetail(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffWrokedDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { salaryCycle: this.form.getRawValue().salaryCycle } as unknown as HrReportControllerResetRequest;
    this.hrReportControllerApi.reset(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reset', error);
        this.submitting.set(false);
      },
    });
  }
}
