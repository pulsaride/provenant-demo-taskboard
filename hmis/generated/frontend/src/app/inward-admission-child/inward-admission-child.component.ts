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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-admission-child',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateCancelBabyAdmission()" [disabled]="submitting()">Inpatient Dashboard</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="saveSelected()" [disabled]="submitting()">Admit</button>
        <label class="m-1 form-label">Admission Type* :</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="admissionType" formControlName="admissionType" (change)="ajax_admissionType_change()">
          <option [ngValue]="null">Select Admission Type</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
        <label class="m-1 form-label">BHT :</label>
        <!-- TODO(widget): p:inputText bound to bhtText not emitted: widget_attributes_unsupported (readonly) -->
        <!-- TODO(widget): p:autoComplete bound to roomFacilityCharge not emitted: widget_attributes_unsupported (disabled) -->
        <label class="m-1 form-label">Comments :</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" class="m-1 w-100 form-control" placeholder="Comment/Reference No" />
        <button type="button" (click)="copyPatientDetailsFromParent()" [disabled]="submitting()">Copy Address &amp; Phone to Baby</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="foriegner" type="checkbox" formControlName="foriegner" />
      <label for="foriegner">Mark as Foreigner</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="claimable" type="checkbox" formControlName="claimable" />
      <label for="claimable">Claimable</label>
        <label>Admitted Time</label>
        <!-- TODO(widget): p:calendar bound to dateOfAdmission not emitted: widget_type_unproven -->
        <label>Referring Doctor</label>
        <!-- TODO(widget): p:autoComplete bound to referringConsultant not emitted: entity_converter_not_proven:source_shape -->
        <label>OPD Doctor</label>
        <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Baby Inpatient Profile</button>
      <!-- TODO(widget): call bound to admissionController.navigateToAdmissionProfileById not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to admissionController.copyPatientDetailsFromParent: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class InwardAdmissionChildComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    foriegner: [false],
    claimable: [false],
  });


  protected admissionController: { bhtText: string | null } = { bhtText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToAdmissionProfileById(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_admission_child.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-admission-child-xhtml');
    this.admissionControllerApi.getBhtText().subscribe({
      next: (value) => { this.admissionController.bhtText = value; /* TODO(read): scalar_control_not_proven: admissionController.bhtText */ },
      error: (error: unknown) => { console.error('admissionController.bhtText', error); },
    });
  }

  protected navigateCancelBabyAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.navigateCancelBabyAdmission
    // business logic not yet extracted for navigateCancelBabyAdmission — see eir::uir's module docs
    console.warn("navigateCancelBabyAdmission: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/inward_admission_child.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_admission_child.xhtml)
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

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected copyPatientDetailsFromParent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.copyPatientDetailsFromParent
    // business logic not yet extracted for copyPatientDetailsFromParent — see eir::uir's module docs
    console.warn("copyPatientDetailsFromParent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_admission_child.xhtml)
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

  protected ajax_admissionType_change(): void {
    if (this.form.controls['admissionType'].invalid) {
      this.form.controls['admissionType'].markAsTouched();
      return;
    }
    this.admissionControllerApi.bhtNumberCalculation().subscribe({
      next: () => {
        this.reload_bh();
        this.reload_cmbDoc();
      },
      error: (error: unknown) => {
        console.error('bhtNumberCalculation', error);
      },
    });
  }

  private reload_bh(): void {
    this.admissionControllerApi.getBhtText().subscribe({
      next: (value) => { this.admissionController.bhtText = value; /* TODO(read): scalar_control_not_proven: admissionController.bhtText */ },
      error: (error: unknown) => { console.error('admissionController.bhtText', error); },
    });
  }

  private reload_cmbDoc(): void {
  }
}
