import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AreaControllerApi } from '../api/area-controller.api';
import { BillControllerApi } from '../api/bill-controller.api';

@Component({
  selector: 'app-optician-patient-edit',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="saveAndNavigateToOpdPatientProfile()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="saveAndNavigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <label class="form-label">Title:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="title" formControlName="title">
          <option [ngValue]="null">Select Title</option>
          @for (item of titleOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to title not reproduced: class, validation_message:requiredMessage -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="w-100 form-control" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
        <label class="form-label">Sex:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sex" formControlName="sex">
          <option [ngValue]="null">Select Gender</option>
          @for (item of sexOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
        <label class="form-label">Age:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control" placeholder="Years" />
        <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control" placeholder="months" />
        <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control" placeholder="days" />
        <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete -->
        <label class="form-label">Date of Birth:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dob" type="text" formControlName="dob" />
        <!-- TODO(widget-attributes): attributes bound to dob not reproduced: class, inputStyle, navigator, pattern -->
        <label class="form-label">Phone Number:</label>
        <!-- TODO(widget): p:inputText bound to phoneNumberStringTransient not emitted: widget_attributes_unsupported (validator, method_validator_not_proven:client_id_not_literal) -->
        <label class="form-label">Mobile Number:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="mobileNumberStringTransient" type="text" formControlName="mobileNumberStringTransient" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: method_validator_message_not_shown, validation_message:validatorMessage -->
        <label class="form-label">Email:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="email" type="text" formControlName="email" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to email not reproduced: child:c:if, validation_message:validatorMessage -->
        <label class="form-label">NIC / Passport No:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="nic" type="text" formControlName="nic" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
        <label class="form-label">Address:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" class="form-control" />
        <label class="form-label">Area</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="area" type="text" autocomplete="off" placeholder="Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
        <label class="form-label">PHN Number:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phn" type="text" formControlName="phn" class="form-control" />
        <button type="button" (click)="generateNewPhnAndAssignToCurrentPatient()" [disabled]="submitting()">Generate</button>
        <label class="form-label">MRN No:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
        <label class="form-label">Comments:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" class="form-control" />
        <label class="form-label w-100">Patient Account:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="hasAnAccount" type="checkbox" formControlName="hasAnAccount" />
      @if (form.get('hasAnAccount')?.value) {<label for="hasAnAccount">Patient has An account</label>} @else {<label for="hasAnAccount">Patient has No Account</label>}
        <!-- TODO(widget-attributes): attributes bound to hasAnAccount not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creditLimit" type="text" formControlName="creditLimit" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to creditLimit not reproduced: autocomplete -->
      }
      <!-- TODO(p:ajax event= process=cmbTitle update=somSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=somSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=&#64;this update=calNewPtDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=calNewPtDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=calNewPtDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=calNewPtDob update=year month day) bound to dob: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=mx-1 event=action process=btnPhn update=txtPhn) bound to patientController.generateNewPhnAndAssignToCurrentPatient: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpticianPatientEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    title: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: ['', [Validators.required]],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    dob: [null as string | null],
    mobileNumberStringTransient: [''],
    email: [''],
    nic: [''],
    address: [''],
    area: [''],
    phn: [''],
    code: [''],
    comments: [''],
    hasAnAccount: [null as boolean | null],
    creditLimit: [0],
  });


  protected billController: { sex: Record<string, string>[] } = { sex: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly billControllerApi: BillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-optician-patient-edit-xhtml');
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
    this.billControllerApi.getTitle$1().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('billController.title~1 items', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('billController.sex items', error); },
    });
  }

  protected saveAndNavigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: gate_not_proven: patientController.saveAndNavigateToOpdPatientProfile
    // business logic not yet extracted for saveAndNavigateToOpdPatientProfile — see eir::uir's module docs
    console.warn("saveAndNavigateToOpdPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/optician/patient_edit.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/optician/patient_edit.xhtml)
    this.submitting.set(false);
  }

  protected generateNewPhnAndAssignToCurrentPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.phoneNumberStringTransient:widget_attributes_unsupported: patientController.generateNewPhnAndAssignToCurrentPatient
    // business logic not yet extracted for generateNewPhnAndAssignToCurrentPatient — see eir::uir's module docs
    console.warn("generateNewPhnAndAssignToCurrentPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
