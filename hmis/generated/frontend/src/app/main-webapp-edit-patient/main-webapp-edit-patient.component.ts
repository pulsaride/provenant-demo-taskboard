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
  selector: 'app-main-webapp-edit-patient',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>Serach Person</label>
        <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:source_shape -->
        <label>Title</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="title" formControlName="title">
          <option value="Mr">Mr.</option>
          <option value="Mrs">Mrs.</option>
          <option value="Miss">Miss.</option>
          <option value="Ms">Ms.</option>
          <option value="Master">Master.</option>
          <option value="Baby">Baby</option>
          <option value="Rev">Rev.</option>
          <option value="RtRev">Rt.Rev</option>
          <option value="Hon">Hon</option>
          <option value="RtHon">Rt.Hon</option>
          <option value="Dr">Dr.</option>
          <option value="DrMrs">Dr.(Mrs)</option>
          <option value="DrMs">Dr.(Ms.)</option>
          <option value="DrMiss">Dr.(Miss)</option>
          <option value="Prof">Prof.</option>
          <option value="Other">Other</option>
        </select>
        <label>Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="nameWithTitle" type="text" formControlName="nameWithTitle" />
        <!-- TODO(widget-attributes): attributes bound to nameWithTitle not reproduced: autocomplete -->
        <label>Sex</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sex" formControlName="sex">
          <option [ngValue]="null">Select Sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Unknown">Unknown</option>
          <option value="Other">Other</option>
        </select>
        <label>Date of Birth</label>
        <!-- TODO(widget): p:calendar bound to dob not emitted: widget_type_unproven (yearRange) -->
        <label>Adress</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" />
        <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
        <label>Phone</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phone" type="text" formControlName="phone" />
        <!-- TODO(widget-attributes): attributes bound to phone not reproduced: maxlength -->
        <button type="submit" [disabled]="submitting()">Save</button>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=panSearch) bound to patientController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class MainWebappEditPatientComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    nameWithTitle: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    address: [''],
    phone: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-edit-patient-xhtml');
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: patientController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/edit_patient.xhtml)
    this.submitting.set(false);
  }
}
