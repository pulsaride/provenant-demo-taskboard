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
import { InvestigationValidatorComponentControllerApi } from '../api/investigation-validator-component-controller.api';

@Component({
  selector: 'app-investigation-value-component',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="addNewValidator()" data-legacy-body>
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
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>Investigations</label>
            <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter) -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Item Validators</label>
            <!-- TODO(widget): h:selectOneMenu bound to currentValidator not emitted: converter_custom (converter) -->
            <div class="ui-panel">
              <div class="ui-panel-content"><!-- TODO(ui_text): layout_id_not_carried --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
            <div align="center">
              <!-- TODO(ui_text): layout_incomplete_row -->
              <label>New Validator</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="newValidatorName" type="text" formControlName="newValidatorName" />
              <button type="submit" [disabled]="submitting()">Save</button>
            </div>
            <!-- TODO(ui_text): layout_attributes_unsupported:facet -->
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;investigationValidatorComponentController.listItemValidator()&#125; process=acPt update=invalcom) bound to investigationValidatorComponentController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process=&#64;this update=panelDetails) bound to investigationValidatorComponentController.currentValidator: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationValueComponentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    newValidatorName: [''],
  });


  protected investigationValidatorComponentController: { newValidatorName: string | null } = { newValidatorName: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly investigationValidatorComponentControllerApi: InvestigationValidatorComponentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-lims-investigation-value-component-xhtml');
    this.investigationValidatorComponentControllerApi.getNewValidatorName().subscribe({
      next: (value) => { this.investigationValidatorComponentController.newValidatorName = value; if (value != null) { this.form.patchValue({ newValidatorName: value }); } },
      error: (error: unknown) => { console.error('investigationValidatorComponentController.newValidatorName', error); },
    });
  }

  protected addNewValidator(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationValidatorComponentController.addNewValidator
    // business logic not yet extracted for addNewValidator — see eir::uir's module docs
    console.warn("addNewValidator: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
