import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-issue-rate-margin-manager',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-4">
            <!-- TODO(ui_text): layout_attributes_unsupported:header -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
            <label>From Department </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): au:department bound to fromDepartment not emitted: widget_not_proven -->
            <label>To Department </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): au:department bound to toDepartment not emitted: widget_not_proven -->
            <label>At Purchase Rate</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="atPurchaseRate" type="checkbox" formControlName="atPurchaseRate" />
            <!-- TODO(widget-attributes): attributes bound to atPurchaseRate not reproduced: class -->
            <label>Margin</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="rateForPharmaceuticals" type="text" formControlName="rateForPharmaceuticals" class="mx-4 w-100" />
            <!-- TODO(widget-attributes): attributes bound to rateForPharmaceuticals not reproduced: autocomplete -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="button" (click)="add()" [disabled]="submitting()">Add </button>
            <button type="button" (click)="createMargins()" [disabled]="submitting()">Fill</button>
            <button type="button" (click)="addAllDep()" [disabled]="submitting()">Add All</button>
          </div>
          <div class="col-8">
            <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <!-- TODO(widget): p:dataTable bound to issueRateMarginsController.items not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-danger event=action) bound to issueRateMarginsController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class IssueRateMarginManagerComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    atPurchaseRate: [false],
    rateForPharmaceuticals: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-issue-rate-margin-manager-xhtml');
  }

  protected add(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: issueRateMarginsController.add
    // business logic not yet extracted for add — see eir::uir's module docs
    console.warn("add: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createMargins(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: issueRateMarginsController.createMargins
    // business logic not yet extracted for createMargins — see eir::uir's module docs
    console.warn("createMargins: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAllDep(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: issueRateMarginsController.addAllDep
    // business logic not yet extracted for addAllDep — see eir::uir's module docs
    console.warn("addAllDep: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
