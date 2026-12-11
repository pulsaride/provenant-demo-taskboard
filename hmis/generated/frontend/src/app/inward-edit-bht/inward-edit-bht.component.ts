import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtEditControllerApi } from '../api/bht-edit-controller.api';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-edit-bht',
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
        <span id="panSearch2">
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            @for (item of loggableInstitutionsOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
          <!-- TODO(widget): admcc:admission_search bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to bhtEditController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtEditController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtEditController.current.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtEditController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
          <button type="button" (click)="navigateToEditAdmissionDetails()" [disabled]="submitting()">Continue</button>
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <button type="button" (click)="saveCurrent()" [disabled]="submitting()">Save</button>
          <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
          <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
          <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
          <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
          <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
          <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
          <button type="button" (click)="navigateToOpdPatientEdit()" [disabled]="submitting()">Edit Patient Details</button>
          <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
          <button type="button" (click)="navigateToManageAllergies()" [disabled]="submitting()">Manage Patient Allergies</button>
          <label>Date of Admission</label>
          <!-- TODO(widget): p:datePicker bound to dateOfAdmission not emitted: widget_type_unproven (inputStyleClass, monthNavigator, readonly, showButtonBar, showTime, timeInput, yearNavigator) -->
          <label>BHT No(full)</label>
          <!-- TODO(widget): p:inputText bound to bhtNo not emitted: widget_attributes_unsupported (readonly) -->
          <label>Consultant</label>
          <!-- TODO(widget): p:autoComplete bound to referringConsultant not emitted: entity_converter_not_proven:source_shape -->
          <label>Medical Officer</label>
          <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape -->
          <label>Doctor who referred patient</label>
          <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
          <label>Staff who referred patient</label>
          <!-- TODO(widget): p:autoComplete bound to referringStaff not emitted: entity_converter_not_proven:source_shape -->
          <label>Referral Institution</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="referredByInstitution" type="text" formControlName="referredByInstitution" />
          <!-- TODO(widget-attributes): attributes bound to referredByInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
          <label>Workplace</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="workplace" type="text" formControlName="workplace" />
          <!-- TODO(widget-attributes): attributes bound to workplace not reproduced: class, inputStyleClass -->
          <label>Referral Number</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="referralId" type="text" formControlName="referralId" class="w-100" />
          <label>Local/Foreigner</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="foriegner" type="checkbox" formControlName="foriegner" />
      <label for="foriegner">Foreigner</label>
          <label class="w-100">Claimable/Non-Claimable</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="claimable" type="checkbox" formControlName="claimable" />
      <label for="claimable">Claimable</label>
          <label>OPD Doctor</label>
          <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape -->
          <label>Referring Doctor</label>
          <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
          <label>Admission Type </label>
          <span>{{ displayValues.name }}</span>
          <label>Payment Method</label>
      <!-- TODO(widget): output bound to bhtEditController.current.paymentMethod not emitted: endpoint_not_available -->
          <label>Discount Scheme</label>
          <!-- TODO(widget): p:dataTable bound to bhtEditController.current.currentPatientRoom not emitted: repeat_source_unproven -->
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="title" formControlName="title">
            <option [ngValue]="null">Select Title</option>
            @for (item of titleOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to title not reproduced: autoWidth, class -->
          <label>Name:</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="name" type="text" formControlName="name" class="mx-2 w-100" />
          <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
          <label>NIC / Passport</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="nic" type="text" formControlName="nic" class="mx-2 w-100" />
          <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
          <label>Mobile No</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="mobile" type="text" formControlName="mobile" class="mx-2 w-100" />
          <label>Home Phone No</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="phone" type="text" formControlName="phone" class="mx-2 w-100" />
          <label>Address</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="address" type="text" formControlName="address" class="mx-2 w-100" />
          <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
          <label>Relationship</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="guardianRelationshipToPatient" formControlName="guardianRelationshipToPatient">
            @for (item of relationshipsOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to guardianRelationshipToPatient not reproduced: class, filter, filterMatchMode -->
        </span>
      }
      <!-- TODO(p:ajax event= listener=#&#123;bhtEditController.onInstitutionChange&#125; update=admissionSearch pnlPatientPreview btnSelect) bound to institution: ajax_update_target_static:btnSelect -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.dateOfAdmission: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardEditBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly relationshipsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referredByInstitution: [''],
    workplace: [''],
    referralId: [''],
    foriegner: [false],
    claimable: [false],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    nic: [''],
    mobile: [''],
    phone: [''],
    address: [''],
    guardianRelationshipToPatient: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected clinicalEntityController: { relationships: Record<string, string>[] } = { relationships: [] };

  protected enumController: { title: Record<string, string>[] } = { title: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtEditControllerApi: BhtEditControllerApi,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-edit-bht-xhtml');
    this.enumControllerApi.getTitle().subscribe({
      next: (value) => { this.enumController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.title', error); },
    });
    this.clinicalEntityControllerApi.getRelationships().subscribe({
      next: (value) => { this.clinicalEntityController.relationships = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.relationships', error); },
    });
    this.enumControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.title items', error); },
    });
    this.clinicalEntityControllerApi.getRelationships().subscribe({
      next: (value) => { this.relationshipsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.relationships items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('guardianRelationshipToPatient', this.relationshipsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditAdmissionDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: bhtEditController.navigateToEditAdmissionDetails
    // business logic not yet extracted for navigateToEditAdmissionDetails — see eir::uir's module docs
    console.warn("navigateToEditAdmissionDetails: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_edit_bht.xhtml)
    this.submitting.set(false);
  }

  protected saveCurrent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: bhtEditController.saveCurrent
    // business logic not yet extracted for saveCurrent — see eir::uir's module docs
    console.warn("saveCurrent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_edit_bht.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_edit_bht.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientEdit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_edit_bht.xhtml)
    this.patientControllerApi.navigateToOpdPatientEdit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientEdit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAllergies(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_edit_bht.xhtml)
    this.bhtEditControllerApi.navigateToManageAllergies().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAllergies', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for bhtEditController.onInstitutionChange
  }
}
