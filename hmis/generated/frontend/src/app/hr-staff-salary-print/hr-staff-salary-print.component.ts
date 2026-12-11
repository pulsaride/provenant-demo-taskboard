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
  selector: 'app-hr-staff-salary-print',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="fetchStaffSalay()" [disabled]="submitting()">Fill Salary</button>
        <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="salaryCycle" formControlName="salaryCycle">
          <option [ngValue]="null">Select Cycle</option>
          @for (item of salaryCyclesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to salaryCycle not reproduced: appendTo, autoWidth, child:p:column, filter, filterMatchMode, var -->
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryFromDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.salaryToDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.workedFromDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffSalaryController.salaryCycle.workedToDate not emitted: endpoint_not_available -->
        <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
        <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
        <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
        <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
        <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
        <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
        <button type="button" (click)="printPreview()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): p:dataTable bound to staffSalaryController.items not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to staffSalaryController.current.staffSalaryComponants not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to staffSalaryController.current.transGrossSalary not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="string" type="text" formControlName="string" />
        <!-- TODO(widget-attributes): attributes bound to string not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" />
        <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
        <button type="button" (click)="split()" [disabled]="submitting()">Process</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="recreateModel()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): ui:repeat bound to staffSalaryController.getSelectedStaffSalaryList not emitted: endpoint_not_available -->
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=cycleDetail) bound to salaryCycle: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;lst&#39;,view).clientId&#125;) bound to offset:11623: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrStaffSalaryPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    string: [''],
    address: [''],
  });


  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_salary_print.xhtml@17219)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_salary_print.xhtml@19357)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_salary_print.xhtml@20435)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-salary-print-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  protected fetchStaffSalay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.fetchStaffSalay
    // business logic not yet extracted for fetchStaffSalay — see eir::uir's module docs
    console.warn("fetchStaffSalay: business logic not yet extracted — see eir::uir's module docs");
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

  protected printPreview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.printPreview
    // business logic not yet extracted for printPreview — see eir::uir's module docs
    console.warn("printPreview: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected split(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): method_not_proven: staffSalaryController.split
    // business logic not yet extracted for split — see eir::uir's module docs
    console.warn("split: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffSalaryController.recreateModel
    // business logic not yet extracted for recreateModel — see eir::uir's module docs
    console.warn("recreateModel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
