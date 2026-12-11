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

@Component({
  selector: 'app-hr-staff-salary',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="ui-panel" style="margin-bottom: 1.25rem;">
          <div class="ui-panel-content">
            <div style="display: flex; gap: 0.5rem;">
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="generate()" [disabled]="submitting()">Generate Salary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="saveSalary()" [disabled]="submitting()">Save Salary</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
        Salary Cycle
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="salaryCycle" formControlName="salaryCycle">
          <option [ngValue]="null">Select Cycle</option>
          @for (item of salaryCyclesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to salaryCycle not reproduced: child:p:column, filter, filterMatchMode, var -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): layout_id_not_carried -->
        Salary From Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryFromDate not emitted: endpoint_not_available -->
        Salary To Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryToDate not emitted: endpoint_not_available -->
        Worked From Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.workedFromDate not emitted: endpoint_not_available -->
        Worked To Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.workedToDate not emitted: endpoint_not_available -->
        PH From Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.dayOffPhFromDate not emitted: endpoint_not_available -->
        PH To Date
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.dayOffPhToDate not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
      <!-- TODO(widget): call bound to staffController.createActiveStaffTable not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to staffController.createActiveStaffOnylSalaryNotGeneratedTable not emitted: endpoint_not_available -->
        <button type="button" class="ui-button-success" (click)="createActiveStaffOnylSalaryGeneratedTable()" [disabled]="submitting()">Salary Generated</button>
        <button type="button" class="ui-button-danger" (click)="createResignedStaffTable()" [disabled]="submitting()">Resigned Staff</button>
        Employee
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
        Institution
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
        Department
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
        Staff Category
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
        Designation
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
        Roster
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to staffController.staffWithCode not emitted: table_attributes_unsupported (filteredValue, selection, selectionMode) -->
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
      <!-- TODO(widget): p:dataTable bound to staffSalaryController.current.staffSalaryComponants not emitted: table_attributes_unsupported (ajax, column:headerText, editable) -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        Salary From
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryFromDate not emitted: endpoint_not_available -->
        to
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryToDate not emitted: endpoint_not_available -->
        <button type="button" class="ui-button-danger" (click)="deleteAll()" [disabled]="submitting()">Delete All</button>
      <!-- TODO(widget): p:dataTable bound to staffSalaryController.items not emitted: table_attributes_unsupported (column:sortBy) -->
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=cycleDetail) bound to salaryCycle: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;staffSalaryController.onEdit&#125;) bound to staffSalaryController.current.staffSalaryComponants: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;lst&#39;,view).clientId&#125;) bound to offset:27524: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=&#64;this update=&#64;all) bound to offset:28145: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=&#64;this update=&#64;all) bound to offset:28145: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class HrStaffSalaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-salary-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  protected generate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.generate
    // business logic not yet extracted for generate — see eir::uir's module docs
    console.warn("generate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSalary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.saveSalary
    // business logic not yet extracted for saveSalary — see eir::uir's module docs
    console.warn("saveSalary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createActiveStaffOnylSalaryGeneratedTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.createActiveStaffOnylSalaryGeneratedTable
    // business logic not yet extracted for createActiveStaffOnylSalaryGeneratedTable — see eir::uir's module docs
    console.warn("createActiveStaffOnylSalaryGeneratedTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createResignedStaffTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.createResignedStaffTable
    // business logic not yet extracted for createResignedStaffTable — see eir::uir's module docs
    console.warn("createResignedStaffTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deleteAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.deleteAll
    // business logic not yet extracted for deleteAll — see eir::uir's module docs
    console.warn("deleteAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
