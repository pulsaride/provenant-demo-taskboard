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
  selector: 'app-worksheet-format',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="addWorksheetItem()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Worksheet Items</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Investigation</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to investigation not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>New Worksheet Item</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="name" type="text" formControlName="name" />
                    <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                    <button type="submit" [disabled]="submitting()">Add</button>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Already Added Items</label></td>
                  <td class="ui-panelgrid-cell">
      <!-- TODO(widget): p:dataTable bound to labWorksheetController.investigation.worksheetItems not emitted: table_attributes_unsupported (ajax, editMode, editable) -->
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=tbl) bound to labWorksheetController.investigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=cellEdit listener=#&#123;labWorksheetController.saveIx()&#125;) bound to labWorksheetController.investigation.worksheetItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WorksheetFormatComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-worksheet-format-xhtml');
  }

  protected addWorksheetItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: labWorksheetController.addWorksheetItem
    // business logic not yet extracted for addWorksheetItem — see eir::uir's module docs
    console.warn("addWorksheetItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
