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
  selector: 'app-hr-report-staff-salary-component',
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
          <p class="page-title">Staff Salary Component</p>
          <p class="page-subtitle">Filter by cycle, component, department or employee and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="salaryCycle" class="field-label">Salary cycle</label>
                  <select id="salaryCycle" formControlName="salaryCycle">
                    <option [ngValue]="null">Select salary cycle</option>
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
                  <label class="field-label">Paysheet component</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completePaySheetComponent bound to paysheetComponent not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Bank</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeBank bound to institutionBank not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Options</label>
                  <div class="checkbox-group">
                    <label for="bool1" class="field-label">Adjusted components</label>
                    <input id="bool1" type="checkbox" formControlName="bool1" />
                  </div>
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createStaffSalaryComponent()" [disabled]="submitting()">Process</button>
                <button type="button" class="btn-action" (click)="createStaffSalaryComponentSpecial()" [disabled]="submitting()">Process special</button>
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
                <span class="report-title-label">Staff Salary Component</span>
                &ngsp;
                <span class="report-cycle-label"> <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.name not emitted: endpoint_not_available --> </span>
                <p class="report-meta"> SC cycle: <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.workedFromDate not emitted: endpoint_not_available --> — <!-- TODO(widget): output bound to hrReportController.reportKeyWord.salaryCycle.workedToDate not emitted: endpoint_not_available --> </p>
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
      <!-- TODO(widget): p:dataTable bound to hrReportController.staffSalaryComponants not emitted: table_attributes_unsupported (column:rendered) -->
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
    </form>
  `,
})
export class HrReportStaffSalaryComponentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    bool1: [false],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected hrReportController: { total: number | null } = { total: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_salary_component.xhtml@12592)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_salary_component.xhtml@21305)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-staff-salary-component-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.hrReportControllerApi.getTotal().subscribe({
      next: (value) => { this.hrReportController.total = value;  },
      error: (error: unknown) => { console.error('hrReportController.total', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  protected createStaffSalaryComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: hrReportController.createStaffSalaryComponent
    // business logic not yet extracted for createStaffSalaryComponent — see eir::uir's module docs
    console.warn("createStaffSalaryComponent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createStaffSalaryComponentSpecial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: hrReportController.createStaffSalaryComponentSpecial
    // business logic not yet extracted for createStaffSalaryComponentSpecial — see eir::uir's module docs
    console.warn("createStaffSalaryComponentSpecial: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
