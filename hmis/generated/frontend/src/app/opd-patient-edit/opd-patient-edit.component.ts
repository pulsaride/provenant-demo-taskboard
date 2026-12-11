import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DialogHost } from '../ui/dialog-host';
import { AreaControllerApi } from '../api/area-controller.api';
import { BillControllerApi } from '../api/bill-controller.api';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerCheckBeforeSaveAndGoToAdmissionRequest, PatientControllerCheckBeforeSavePatientRequest, PatientControllerSaveAndNavigateToAdmissionProfileRequest } from '../api/models';

@Component({
  selector: 'app-opd-patient-edit',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
      <button type="button" (click)="checkBeforeSavePatient()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="checkBeforeSavePatient()" [disabled]="submitting()">Patient Profile</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="checkBeforeSaveAndGoToAdmission()" [disabled]="submitting()">Inpatient Dashboard</button>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100 form-control" placeholder="Full name as in official documents" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nameWithInitials" type="text" formControlName="nameWithInitials" class="w-100 form-control" placeholder="e.g. A.B. Perera" />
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
      <input id="dob" type="text" formControlName="dob" (change)="ajax_dob_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to dob not reproduced: class, inputStyle, navigator, pattern -->
      <label class="form-label">Phone Number:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: method_validator_message_not_shown, validation_message:validatorMessage -->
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
      <!-- TODO(widget): p:dataTable bound to patientController.possibleDuplicatePatients not emitted: endpoint_not_available -->
      <label class="form-label">Address:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="form-control" />
      <label class="form-label">Area</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" placeholder="Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <label class="form-label">Patient Specific Status:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="specificStatus" formControlName="specificStatus">
        @for (item of allPatientSpecificLabelsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to specificStatus not reproduced: class -->
      <label class="form-label">Comment for Patient Specific Status:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="specificStatusComment" type="text" formControlName="specificStatusComment" class="form-control" />
      <label class="form-label">PHN Number:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phn" type="text" formControlName="phn" class="form-control" />
      <button type="button" (click)="generateNewPhnAndAssignToCurrentPatient()" [disabled]="submitting()">Generate</button>
      <label class="form-label">MRN No:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <label class="form-label">Religion:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="religion" formControlName="religion">
        <option [ngValue]="null">Select Religion</option>
        @for (item of religionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to religion not reproduced: class -->
      <label class="form-label">Civil Status:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="civilStatus" formControlName="civilStatus">
        <option [ngValue]="null">Select Civil Status</option>
        @for (item of civilStatusOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to civilStatus not reproduced: class -->
      <label class="form-label">Blood Group:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bloodGroup" formControlName="bloodGroup">
        <option [ngValue]="null">Select Blood Group</option>
        @for (item of bloodGroupOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to bloodGroup not reproduced: class -->
      <label class="form-label">Occupation:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="occupation" formControlName="occupation">
        <option [ngValue]="null">Select Occupation</option>
        @for (item of occupationOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to occupation not reproduced: class -->
      <label class="form-label">Race:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="race" formControlName="race">
        <option [ngValue]="null">Select Race</option>
        @for (item of racesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to race not reproduced: class -->
      <label class="form-label">Comments:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="form-control" />
      <label class="form-label w-100">Patient Account:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="hasAnAccount" type="checkbox" formControlName="hasAnAccount" />
      @if (form.get('hasAnAccount')?.value) {<label for="hasAnAccount">Patient has An account</label>} @else {<label for="hasAnAccount">Patient has No Account</label>}
      <!-- TODO(widget-attributes): attributes bound to hasAnAccount not reproduced: class -->
      <label class="form-label w-100">Mark as forigner :</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="foreigner" type="checkbox" formControlName="foreigner" />
      @if (form.get('foreigner')?.value) {<label for="foreigner">Patient is Forigner</label>} @else {<label for="foreigner">Patient is Local</label>}
      <!-- TODO(widget-attributes): attributes bound to foreigner not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditLimit" type="text" formControlName="creditLimit" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to creditLimit not reproduced: autocomplete -->
      <dialog id="dlg_dlgBlacklistSaveWarning">
        <header>⚠ Patient is Blacklisted</header>
      <!-- TODO(widget): output bound to patientController.current.reasonForBlacklist not emitted: endpoint_not_available -->
        <button type="button" (click)="saveAndNavigateToOpdPatientProfile()" [disabled]="submitting()">Yes, Save Anyway</button>
        <button type="button" (click)="hide_dlgBlacklistSaveWarning()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_dlgBlacklistSaveAdmissionWarning">
        <header>⚠ Patient is Blacklisted</header>
      <!-- TODO(widget): output bound to patientController.current.reasonForBlacklist not emitted: endpoint_not_available -->
        <button type="button" (click)="saveAndNavigateToAdmissionProfile()" [disabled]="submitting()">Yes, Save Anyway</button>
        <button type="button" (click)="hide_dlgBlacklistSaveAdmissionWarning()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_dlgDuplicatePatientSaveWarning">
        <header>⚠ Possible Duplicate Patient</header>
        <button type="button" (click)="saveAndNavigateToOpdPatientProfile()" [disabled]="submitting()">Yes, Create New Patient</button>
        <button type="button" (click)="hide_dlgDuplicatePatientSaveWarning()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_dlgDuplicatePatientAdmissionWarning">
        <header>⚠ Possible Duplicate Patient</header>
        <button type="button" (click)="saveAndNavigateToAdmissionProfile()" [disabled]="submitting()">Yes, Create New Patient</button>
        <button type="button" (click)="hide_dlgDuplicatePatientAdmissionWarning()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton class=ui-button-success m-1  event=action iconPos=left update=&#64;form) bound to patientController.checkBeforeSavePatient: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1  event=action iconPos=left update=&#64;form) bound to patientController.checkBeforeSavePatient: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=cmbTitle update=somSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=somSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;patientController.checkForPossibleDuplicatePatients()&#125; process=&#64;this update=panDuplicateWarningInline) bound to name: ajax_attribute_unsupported:async -->
      <!-- TODO(p:ajax event=keyup process=&#64;this update=calNewPtDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=calNewPtDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=calNewPtDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=calNewPtDob update=year month day) bound to dob: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;patientController.checkForPossibleDuplicatePatients()&#125; process=&#64;this update=panDuplicateWarningInline) bound to nic: ajax_attribute_unsupported:async -->
      <!-- TODO(p:commandButton class=mx-1 event=action process=btnPhn update=txtPhn :growl) bound to patientController.generateNewPhnAndAssignToCurrentPatient: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgBlacklistSaveWarning&#39;).hide(); return false;) bound to offset:31733: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgBlacklistSaveWarning&#39;).hide(); return false;) bound to offset:31733: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgBlacklistSaveAdmissionWarning&#39;).hide(); return false;) bound to offset:34099: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgBlacklistSaveAdmissionWarning&#39;).hide(); return false;) bound to offset:34099: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDuplicatePatientSaveWarning&#39;).hide(); return false;) bound to offset:36349: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDuplicatePatientSaveWarning&#39;).hide(); return false;) bound to offset:36349: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDuplicatePatientAdmissionWarning&#39;).hide(); return false;) bound to offset:38617: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDuplicatePatientAdmissionWarning&#39;).hide(); return false;) bound to offset:38617: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class OpdPatientEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly religionOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly civilStatusOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly bloodGroupOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly occupationOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly racesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    title: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: ['', [Validators.required]],
    fullName: [''],
    nameWithInitials: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    dob: [null as string | null],
    phoneNumberStringTransient: [''],
    mobileNumberStringTransient: [''],
    email: [''],
    nic: [''],
    address: [''],
    area: [''],
    specificStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatusComment: [''],
    phn: [''],
    code: [''],
    religion: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    civilStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    bloodGroup: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    occupation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    race: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    hasAnAccount: [null as boolean | null],
    foreigner: [false],
    creditLimit: [0],
  });


  protected billController: { sex: Record<string, string>[] } = { sex: [] };

  protected clinicalEntityController: { religion: Record<string, string>[]; civilStatus: Record<string, string>[]; bloodGroup: Record<string, string>[]; occupation: Record<string, string>[]; races: Record<string, string>[] } = { religion: [], civilStatus: [], bloodGroup: [], occupation: [], races: [] };

  protected patientController: { allPatientSpecificLabels: Record<string, string>[] } = { allPatientSpecificLabels: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly dialogHost: DialogHost,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly billControllerApi: BillControllerApi,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method viewDuplicatePatientProfile(path): argument binding unproven, no call emitted (source: src/main/webapp/opd/patient_edit.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-patient-edit-xhtml');
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
    this.clinicalEntityControllerApi.getReligion().subscribe({
      next: (value) => { this.clinicalEntityController.religion = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.religion', error); },
    });
    this.clinicalEntityControllerApi.getCivilStatus().subscribe({
      next: (value) => { this.clinicalEntityController.civilStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.civilStatus', error); },
    });
    this.clinicalEntityControllerApi.getBloodGroup().subscribe({
      next: (value) => { this.clinicalEntityController.bloodGroup = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.bloodGroup', error); },
    });
    this.clinicalEntityControllerApi.getOccupation().subscribe({
      next: (value) => { this.clinicalEntityController.occupation = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.occupation', error); },
    });
    this.clinicalEntityControllerApi.getRaces().subscribe({
      next: (value) => { this.clinicalEntityController.races = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.races', error); },
    });
    this.billControllerApi.getTitle$1().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.title~1 items', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex items', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.allPatientSpecificLabelsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels items', error); },
    });
    this.clinicalEntityControllerApi.getReligion().subscribe({
      next: (value) => { this.religionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.religion items', error); },
    });
    this.clinicalEntityControllerApi.getCivilStatus().subscribe({
      next: (value) => { this.civilStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.civilStatus items', error); },
    });
    this.clinicalEntityControllerApi.getBloodGroup().subscribe({
      next: (value) => { this.bloodGroupOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.bloodGroup items', error); },
    });
    this.clinicalEntityControllerApi.getOccupation().subscribe({
      next: (value) => { this.occupationOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.occupation items', error); },
    });
    this.clinicalEntityControllerApi.getRaces().subscribe({
      next: (value) => { this.racesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.races items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected checkBeforeSavePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentComments: this.form.getRawValue().comments, currentCreditLimit: this.form.getRawValue().creditLimit, currentHasAnAccount: this.form.getRawValue().hasAnAccount, currentMobileNumberStringTransient: this.form.getRawValue().mobileNumberStringTransient, currentPersonAddress: this.form.getRawValue().address, currentPersonAgeDaysComponent: this.form.getRawValue().ageDaysComponent, currentPersonAgeMonthsComponent: this.form.getRawValue().ageMonthsComponent, currentPersonAgeYearsComponent: this.form.getRawValue().ageYearsComponent, currentPersonArea: this.form.getRawValue().area, currentPersonBloodGroup: this.form.getRawValue().bloodGroup, currentPersonCivilStatus: this.form.getRawValue().civilStatus, currentPersonDob: this.form.getRawValue().dob, currentPersonEmail: this.form.getRawValue().email, currentPersonForeigner: this.form.getRawValue().foreigner, currentPersonFullName: this.form.getRawValue().fullName, currentPersonName: this.form.getRawValue().name, currentPersonNameWithInitials: this.form.getRawValue().nameWithInitials, currentPersonNic: this.form.getRawValue().nic, currentPersonOccupation: this.form.getRawValue().occupation, currentPersonRace: this.form.getRawValue().race, currentPersonReligion: this.form.getRawValue().religion, currentPersonSex: this.form.getRawValue().sex, currentPersonTitle: this.form.getRawValue().title, currentPhn: this.form.getRawValue().phn, currentPhoneNumberStringTransient: this.form.getRawValue().phoneNumberStringTransient, currentSpecificStatus: this.form.getRawValue().specificStatus, currentSpecificStatusComment: this.form.getRawValue().specificStatusComment } as unknown as PatientControllerCheckBeforeSavePatientRequest;
    this.patientControllerApi.checkBeforeSavePatient(body).subscribe({
      next: (answer) => {
        if (this.dialogHost.redirect(answer)) { return; }
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.dialogHost.widgets(answer, (widget, show) => { this.dialogWidget(widget, show); });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 422) {
          const answer = error.error as { messages?: readonly { severity: string; summary: string; detail?: string; clientId?: string }[] } | null;
          this.facesMessages.show(answer?.messages ?? []);
        } else {
          this.facesMessages.clear();
        }
        console.error('checkBeforeSavePatient', error);
        this.submitting.set(false);
      },
    });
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
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/patient_edit.xhtml)
    this.submitting.set(false);
  }

  protected checkBeforeSaveAndGoToAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/patient_edit.xhtml)
    const body = { currentCode: this.form.getRawValue().code, currentComments: this.form.getRawValue().comments, currentCreditLimit: this.form.getRawValue().creditLimit, currentHasAnAccount: this.form.getRawValue().hasAnAccount, currentMobileNumberStringTransient: this.form.getRawValue().mobileNumberStringTransient, currentPersonAddress: this.form.getRawValue().address, currentPersonAgeDaysComponent: this.form.getRawValue().ageDaysComponent, currentPersonAgeMonthsComponent: this.form.getRawValue().ageMonthsComponent, currentPersonAgeYearsComponent: this.form.getRawValue().ageYearsComponent, currentPersonArea: this.form.getRawValue().area, currentPersonBloodGroup: this.form.getRawValue().bloodGroup, currentPersonCivilStatus: this.form.getRawValue().civilStatus, currentPersonDob: this.form.getRawValue().dob, currentPersonEmail: this.form.getRawValue().email, currentPersonForeigner: this.form.getRawValue().foreigner, currentPersonFullName: this.form.getRawValue().fullName, currentPersonName: this.form.getRawValue().name, currentPersonNameWithInitials: this.form.getRawValue().nameWithInitials, currentPersonNic: this.form.getRawValue().nic, currentPersonOccupation: this.form.getRawValue().occupation, currentPersonRace: this.form.getRawValue().race, currentPersonReligion: this.form.getRawValue().religion, currentPersonSex: this.form.getRawValue().sex, currentPersonTitle: this.form.getRawValue().title, currentPhn: this.form.getRawValue().phn, currentPhoneNumberStringTransient: this.form.getRawValue().phoneNumberStringTransient, currentSpecificStatus: this.form.getRawValue().specificStatus, currentSpecificStatusComment: this.form.getRawValue().specificStatusComment } as unknown as PatientControllerCheckBeforeSaveAndGoToAdmissionRequest;
    this.patientControllerApi.checkBeforeSaveAndGoToAdmission(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 422) {
          const answer = error.error as { messages?: readonly { severity: string; summary: string; detail?: string; clientId?: string }[] } | null;
          this.facesMessages.show(answer?.messages ?? []);
        } else {
          this.facesMessages.clear();
        }
        console.error('checkBeforeSaveAndGoToAdmission', error);
        this.submitting.set(false);
      },
    });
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

  protected saveAndNavigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: gate_not_proven: patientController.saveAndNavigateToOpdPatientProfile
    // business logic not yet extracted for saveAndNavigateToOpdPatientProfile — see eir::uir's module docs
    console.warn("saveAndNavigateToOpdPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient_edit.xhtml)
    this.submitting.set(false);
  }

  protected saveAndNavigateToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient_edit.xhtml)
    const body = { currentCode: this.form.getRawValue().code, currentComments: this.form.getRawValue().comments, currentCreditLimit: this.form.getRawValue().creditLimit, currentHasAnAccount: this.form.getRawValue().hasAnAccount, currentMobileNumberStringTransient: this.form.getRawValue().mobileNumberStringTransient, currentPersonAddress: this.form.getRawValue().address, currentPersonAgeDaysComponent: this.form.getRawValue().ageDaysComponent, currentPersonAgeMonthsComponent: this.form.getRawValue().ageMonthsComponent, currentPersonAgeYearsComponent: this.form.getRawValue().ageYearsComponent, currentPersonArea: this.form.getRawValue().area, currentPersonBloodGroup: this.form.getRawValue().bloodGroup, currentPersonCivilStatus: this.form.getRawValue().civilStatus, currentPersonDob: this.form.getRawValue().dob, currentPersonEmail: this.form.getRawValue().email, currentPersonForeigner: this.form.getRawValue().foreigner, currentPersonFullName: this.form.getRawValue().fullName, currentPersonName: this.form.getRawValue().name, currentPersonNameWithInitials: this.form.getRawValue().nameWithInitials, currentPersonNic: this.form.getRawValue().nic, currentPersonOccupation: this.form.getRawValue().occupation, currentPersonRace: this.form.getRawValue().race, currentPersonReligion: this.form.getRawValue().religion, currentPersonSex: this.form.getRawValue().sex, currentPersonTitle: this.form.getRawValue().title, currentPhn: this.form.getRawValue().phn, currentPhoneNumberStringTransient: this.form.getRawValue().phoneNumberStringTransient, currentSpecificStatus: this.form.getRawValue().specificStatus, currentSpecificStatusComment: this.form.getRawValue().specificStatusComment } as unknown as PatientControllerSaveAndNavigateToAdmissionProfileRequest;
    this.patientControllerApi.saveAndNavigateToAdmissionProfile(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 422) {
          const answer = error.error as { messages?: readonly { severity: string; summary: string; detail?: string; clientId?: string }[] } | null;
          this.facesMessages.show(answer?.messages ?? []);
        } else {
          this.facesMessages.clear();
        }
        console.error('saveAndNavigateToAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_dob_dateSelect(): void {
    if (this.form.controls['dob'].invalid) {
      this.form.controls['dob'].markAsTouched();
      return;
    }
    this.patientControllerApi.checkForPossibleDuplicatePatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_panDuplicateWarningInline();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('checkForPossibleDuplicatePatients', error);
      },
    });
  }

  private reload_panDuplicateWarningInline(): void {
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      case 'panDuplicateWarningInline':
        this.reload_panDuplicateWarningInline();
        break;
      default:
        break;
    }
  }

  protected show_dlgBlacklistSaveWarning(): void {
    (document.getElementById('dlg_dlgBlacklistSaveWarning') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgBlacklistSaveWarning(): void {
    (document.getElementById('dlg_dlgBlacklistSaveWarning') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgBlacklistSaveAdmissionWarning(): void {
    (document.getElementById('dlg_dlgBlacklistSaveAdmissionWarning') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgBlacklistSaveAdmissionWarning(): void {
    (document.getElementById('dlg_dlgBlacklistSaveAdmissionWarning') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgDuplicatePatientSaveWarning(): void {
    (document.getElementById('dlg_dlgDuplicatePatientSaveWarning') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDuplicatePatientSaveWarning(): void {
    (document.getElementById('dlg_dlgDuplicatePatientSaveWarning') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgDuplicatePatientAdmissionWarning(): void {
    (document.getElementById('dlg_dlgDuplicatePatientAdmissionWarning') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDuplicatePatientAdmissionWarning(): void {
    (document.getElementById('dlg_dlgDuplicatePatientAdmissionWarning') as HTMLDialogElement | null)?.close();
  }

  /** Shows or hides the dialog of a widget variable a command answered. */
  private dialogWidget(widget: string, show: boolean): void {
    switch (widget) {
      case 'dlgBlacklistSaveWarning':
        if (show) { this.show_dlgBlacklistSaveWarning(); } else { this.hide_dlgBlacklistSaveWarning(); }
        break;
      case 'dlgBlacklistSaveAdmissionWarning':
        if (show) { this.show_dlgBlacklistSaveAdmissionWarning(); } else { this.hide_dlgBlacklistSaveAdmissionWarning(); }
        break;
      case 'dlgDuplicatePatientSaveWarning':
        if (show) { this.show_dlgDuplicatePatientSaveWarning(); } else { this.hide_dlgDuplicatePatientSaveWarning(); }
        break;
      case 'dlgDuplicatePatientAdmissionWarning':
        if (show) { this.show_dlgDuplicatePatientAdmissionWarning(); } else { this.hide_dlgDuplicatePatientAdmissionWarning(); }
        break;
      default:
        console.error('dialog: no dialog for', widget, show);
        break;
    }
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
