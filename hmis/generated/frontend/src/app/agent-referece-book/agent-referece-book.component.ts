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
  selector: 'app-agent-referece-book',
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
        <div class="ui-panel ui-fluid">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Collecting Centre Reference Book</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid ui-panelgrid-blank ui-g-2 w-75">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell ui-md-6"><label>Collecting Centre Name</label></td>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                    <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell ui-md-6"><label>Book Number</label></td>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="strbookNumber" type="text" formControlName="strbookNumber" class="w-100" />
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell ui-md-6"><label>Starting Reference Number (Minimum 01)</label></td>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <!-- TODO(widget): p:inputText bound to startingReferenceNumber not emitted: converter_number_unsupported (child:f:convertNumber) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell ui-md-6"><label>Ending Reference Number (Maximum 99)</label></td>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <!-- TODO(widget): p:inputText bound to endingReferenceNumber not emitted: converter_number_unsupported (child:f:convertNumber) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <button type="button" class="ui-button-warning" (click)="makeNull()" [disabled]="submitting()">Clear</button>
                  </td>
                  <td class="ui-panelgrid-cell ui-md-6">
                    <button type="button" class="ui-button-success" (click)="saveLabBook()" [disabled]="submitting()">Save</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class AgentRefereceBookComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    strbookNumber: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-agent-referece-book-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveLabBook(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.saveLabBook
    // business logic not yet extracted for saveLabBook — see eir::uir's module docs
    console.warn("saveLabBook: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
