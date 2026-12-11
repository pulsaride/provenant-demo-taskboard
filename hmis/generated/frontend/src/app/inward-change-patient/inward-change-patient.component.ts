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
import { ConversationContext } from '../api/conversation';
import { AdmissionPatientChangeControllerApi } from '../api/admission-patient-change-controller.api';
import { AdmissionPatientChangeControllerOriginalPatientView, AdmissionPatientChangeControllerPatientView } from '../api/models';

@Component({
  selector: 'app-inward-change-patient',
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
        <span id="panChangePatient">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            @for (item of loggableInstitutionsOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
          <!-- TODO(widget): admcc:admission_search bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
          <button type="button" (click)="loadAdmission()" [disabled]="submitting()">Continue</button>
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <button type="button" (click)="prepareForNew()" [disabled]="submitting()">Search Another</button>
          <label class="font-weight-bold">BHT Number:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.bhtNo not emitted: endpoint_not_available -->
          <label class="font-weight-bold">Admission Date:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.dateOfAdmission not emitted: endpoint_not_available -->
          <label class="font-weight-bold">Consultant:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.referringConsultant.person.nameWithTitle not emitted: endpoint_not_available -->
          <label class="font-weight-bold mx-3">Name:</label>
          <span>{{ displayValues.nameWithTitle }}</span>
          <label class="font-weight-bold mx-3">PHN:</label>
          <label class="font-weight-bold mx-3">Gender:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.patient.person.sex not emitted: endpoint_not_available -->
          <label class="font-weight-bold mx-3">Date of Birth:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.patient.person.dob not emitted: endpoint_not_available -->
          <label class="font-weight-bold mx-3">Age:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.patient.person.ageAsString not emitted: endpoint_not_available -->
          <label class="font-weight-bold mx-3">Mobile:</label>
          <label class="font-weight-bold mx-3">NIC:</label>
          <label class="font-weight-bold mx-3">Address:</label>
          <button type="button" (click)="prepareConfirmation()" [disabled]="submitting()">Prepare to Change Patient</button>
          <label class="font-weight-bold">BHT Number:</label>
      <!-- TODO(widget): output bound to admissionPatientChangeController.current.bhtNo not emitted: endpoint_not_available -->
          <span>{{ admissionPatientChangeController.originalPatient?.person?.nameWithTitle }}</span>
          <span>{{ admissionPatientChangeController.originalPatient?.phn }}</span>
          <span>{{ admissionPatientChangeController.originalPatient?.id }}</span>
          <span>{{ admissionPatientChangeController.patient?.person?.nameWithTitle }}</span>
          <span>{{ admissionPatientChangeController.patient?.phn }}</span>
          <span>{{ admissionPatientChangeController.patient?.id }}</span>
          <button type="button" (click)="cancelChange()" [disabled]="submitting()">Cancel</button>
          <button type="button" (click)="confirmPatientChange()" [disabled]="submitting()">Confirm &amp; Change Patient</button>
        </span>
        <!-- TODO(ui_text): html_element_not_carried:style -->
      }
    </form>
  `,
})
export class InwardChangePatientComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionPatientChangeController: { originalPatient: AdmissionPatientChangeControllerOriginalPatientView | null; patient: AdmissionPatientChangeControllerPatientView | null } = { originalPatient: null, patient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionPatientChangeControllerApi: AdmissionPatientChangeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-change-patient-xhtml');
    this.admissionPatientChangeControllerApi.getOriginalPatient().subscribe({
      next: (value) => { this.admissionPatientChangeController.originalPatient = value;  },
      error: (error: unknown) => { console.error('admissionPatientChangeController.originalPatient', error); },
    });
    this.admissionPatientChangeControllerApi.getPatient().subscribe({
      next: (value) => { this.admissionPatientChangeController.patient = value;  },
      error: (error: unknown) => { console.error('admissionPatientChangeController.patient', error); },
    });
  }

  protected loadAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: admissionPatientChangeController.loadAdmission
    // business logic not yet extracted for loadAdmission — see eir::uir's module docs
    console.warn("loadAdmission: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareForNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: admissionPatientChangeController.prepareForNew
    // business logic not yet extracted for prepareForNew — see eir::uir's module docs
    console.warn("prepareForNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareConfirmation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: admissionPatientChangeController.prepareConfirmation
    // business logic not yet extracted for prepareConfirmation — see eir::uir's module docs
    console.warn("prepareConfirmation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: admissionPatientChangeController.cancelChange
    // business logic not yet extracted for cancelChange — see eir::uir's module docs
    console.warn("cancelChange: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected confirmPatientChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: admissionPatientChangeController.confirmPatientChange
    // business logic not yet extracted for confirmPatientChange — see eir::uir's module docs
    console.warn("confirmPatientChange: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_change_patient.xhtml)
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for admissionPatientChangeController.onInstitutionChange
  }
}
