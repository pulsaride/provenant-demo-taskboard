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
import { SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest, SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest, SalaryCycleControllerStaffSalarysGroupView } from '../api/models';

@Component({
  selector: 'app-hr-report-staff-payroll-department',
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
        <div class="page-header noPrintButton">
          <p class="page-title">Staff payroll by department</p>
          <p class="page-subtitle">Select a salary cycle and institution then process to generate</p>
        </div>
        <div class="ui-panel controls-panel noPrintButton">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="current" class="field-label">Salary cycle</label>
                  <select id="current" formControlName="current">
                    @for (item of salaryCyclesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to current not reproduced: appendTo, autoWidth, child:p:column, filter, filterMatchMode, var -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                  <!-- TODO(ui_text): text_expression_not_carried -->
                </div>
                <div class="field-group">
                  <label class="field-label">Institution</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="fillStaffPayRollDepartmentWise()" [disabled]="submitting()">Process</button>
                <button type="button" class="btn-action" (click)="fillStaffPayRollBlockedDepartmentWise()" [disabled]="submitting()">Process hold list</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): script_not_carried -->
                <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
              </div>
            </div>
          </div>
        </div>
        <div class="report-panel">
          <div class="report-header-wrap"><span class="report-title-label">Staff payroll by department</span>&ngsp;<span class="report-cycle-label"> <!-- TODO(widget): output bound to salaryCycleController.current.name not emitted: endpoint_not_available --> </span><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.institution.name not emitted: endpoint_not_available --> </div>
          <div class="payroll-table-wrap">
            <table id="tbl" class="payroll-table">
              <thead>
                <tr>
                  <th class="col-left" colspan="4">Department</th>
                  <th>Basic + BR</th>
                  <th>Merchan.</th>
                  <th>Poya</th>
                  <th>Day off</th>
                  <th>Basic adj.</th>
                  <th>Total salary</th>
                  <th>No pay basic</th>
                  <th>EPF/ETF deductible</th>
                  <!-- TODO(widget): ui:repeat bound to salaryCycleController.headersAdd not emitted: repeat_source_unproven -->
                  <th>Allow. adj.</th>
                  <th>No pay allow.</th>
                  <th>Total allow.</th>
                  <th>Gross salary</th>
                  <th>EPF staff</th>
                  <!-- TODO(widget): ui:repeat bound to salaryCycleController.headersSub not emitted: repeat_source_unproven -->
                  <th>Total deduct.</th>
                  <th>Net salary</th>
                  <th>EPF company</th>
                  <th>ETF company</th>
                </tr>
              </thead>
              <tbody>
                @for (scc of salaryCycleController.staffSalarysGroup; track $index) {
                  <tr>
                    <td class="col-left" colspan="4">{{ scc.departmentString }}</td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    @for (col1 of scc.transStaffSalaryComponantsAddition; track $index) {
                      <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    }
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    @for (col2 of scc.transStaffSalaryComponantsSubtraction; track $index) {
                      <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    }
                    <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                  </tr>
                }
                <tr class="totals-row">
                  <td colspan="4" class="col-left">Total</td>
                  <td>
                    <span>{{ displayValues.basicVal }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.mercAll }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.poyaAll }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.dayOffAll }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.adjstBasic }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.tranGrossSal }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.noPayBasic }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.epfDeduct }}</span>
                  </td>
                  <!-- TODO(widget): ui:repeat bound to salaryCycleController.footerAdd not emitted: repeat_source_unproven -->
                  <td>
                    <span>{{ displayValues.adjustAll }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.noPayValAll }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.transTotAll }}</span>
                  </td>
                  <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td>
                    <span>{{ displayValues.epfStaffVal }}</span>
                  </td>
                  <!-- TODO(widget): ui:repeat bound to salaryCycleController.footerSub not emitted: repeat_source_unproven -->
                  <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td>
                    <span>{{ displayValues.epfComVal }}</span>
                  </td>
                  <td>
                    <span>{{ displayValues.etfComVal }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="report-table-footer">
            <span>Print by: <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available --></span>
            <span>·</span>
            <span>{{ displayValues.currentDateTime }}</span>
            <span>·</span>
            This is a system generated report.
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportStaffPayrollDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { basicVal: number; mercAll: number; poyaAll: number; dayOffAll: number; adjstBasic: number; tranGrossSal: number; noPayBasic: number; epfDeduct: number; adjustAll: number; noPayValAll: number; transTotAll: number; epfStaffVal: number; epfComVal: number; etfComVal: number; currentDateTime: string } = { basicVal: 0, mercAll: 0, poyaAll: 0, dayOffAll: 0, adjstBasic: 0, tranGrossSal: 0, noPayBasic: 0, epfDeduct: 0, adjustAll: 0, noPayValAll: 0, transTotAll: 0, epfStaffVal: 0, epfComVal: 0, etfComVal: 0, currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[]; basicVal: number | null; mercAll: number | null; poyaAll: number | null; dayOffAll: number | null; adjstBasic: number | null; tranGrossSal: number | null; noPayBasic: number | null; epfDeduct: number | null; adjustAll: number | null; noPayValAll: number | null; transTotAll: number | null; epfStaffVal: number | null; epfComVal: number | null; etfComVal: number | null; staffSalarysGroup: SalaryCycleControllerStaffSalarysGroupView[] } = { salaryCycles: [], basicVal: null, mercAll: null, poyaAll: null, dayOffAll: null, adjstBasic: null, tranGrossSal: null, noPayBasic: null, epfDeduct: null, adjustAll: null, noPayValAll: null, transTotAll: null, epfStaffVal: null, epfComVal: null, etfComVal: null, staffSalarysGroup: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_payroll_department.xhtml@9136)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-payroll-department-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getBasicVal().subscribe({
      next: (value) => { this.salaryCycleController.basicVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.basicVal', error); },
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
    this.salaryCycleControllerApi.getEpfComVal().subscribe({
      next: (value) => { this.salaryCycleController.epfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfComVal', error); },
    });
    this.salaryCycleControllerApi.getEtfComVal().subscribe({
      next: (value) => { this.salaryCycleController.etfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.etfComVal', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.salaryCycleControllerApi.getStaffSalarysGroup().subscribe({
      next: (value) => { this.salaryCycleController.staffSalarysGroup = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.staffSalarysGroup', error); },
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

  protected fillStaffPayRollDepartmentWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest;
    this.salaryCycleControllerApi.fillStaffPayRollDepartmentWise(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRollDepartmentWise', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillStaffPayRollBlockedDepartmentWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest;
    this.salaryCycleControllerApi.fillStaffPayRollBlockedDepartmentWise(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRollBlockedDepartmentWise', error);
        this.submitting.set(false);
      },
    });
  }
}
