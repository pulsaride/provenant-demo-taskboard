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
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-patient-basic-info',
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
        <div class="container-fluid">
          <div class="row justify-content-center">
            <div class="col-md-12 mt-5">
              <div class="card">
                <div class="card-header text-center">
                  <h4>Patient Profile</h4>
                </div>
                <div class="card-body row">
                  <div class="col-md-4"><!-- TODO(ui_text): component_library_not_modelled --></div>
                  <div class="col-md-8">
                    <div class="card">
                      <div class="card-body">
                        <div class="row">
                          <div class="col-md-4  d-grid gap-2">
                            <button type="button" class="btn btn-primary btn-block mb-2" (click)="toOpdBilling()" [disabled]="submitting()">OPD Billing</button>
                            <button type="button" class="btn btn-primary mb-2" (click)="toPharmacyBilling()" [disabled]="submitting()">Pharmacy Billing</button>
                            <button type="button" class="btn btn-primary mb-2" (click)="toAdmit()" [disabled]="submitting()">Admit</button>
                            <button type="button" class="btn btn-primary mb-2" (click)="toChannelling()" [disabled]="submitting()">Channelling</button>
                          </div>
                          <div class="col-md-4  d-grid gap-2">
                            <button type="button" class="btn btn-secondary mb-2" (click)="toEmrPatientProfile()" [disabled]="submitting()">Patient Details</button>
                            <button type="button" class="btn btn-secondary mb-2" (click)="toChannelling()" [disabled]="submitting()">Edit</button>
                            <button type="button" class="btn btn-secondary mb-2" (click)="toEmrPatientProfile()" [disabled]="submitting()">Visit</button>
                            <button type="button" class="btn btn-secondary mb-2" (click)="toQueue()" [disabled]="submitting()">Queue</button>
                          </div>
                          <div class="col-md-4  d-grid gap-2">
                            <button type="button" class="btn btn-info mb-2" (click)="toRecords()" [disabled]="submitting()">Lab Tests</button>
                            <button type="button" class="btn btn-info mb-2" (click)="toAdmit()" [disabled]="submitting()">Radiology</button>
                            <button type="button" class="btn btn-info mb-2" (click)="toRecords()" [disabled]="submitting()">Images</button>
                            <button type="button" class="btn btn-info mb-2" (click)="toRecords()" [disabled]="submitting()">History</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PatientBasicInfoComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-patient-basic-info-xhtml');
  }

  protected toOpdBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toOpdBilling().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toOpdBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected toPharmacyBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toPharmacyBilling().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toPharmacyBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAdmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toAdmit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAdmit', error);
        this.submitting.set(false);
      },
    });
  }

  protected toChannelling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toChannelling().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toChannelling', error);
        this.submitting.set(false);
      },
    });
  }

  protected toEmrPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toEmrPatientProfile
    // business logic not yet extracted for toEmrPatientProfile — see eir::uir's module docs
    console.warn("toEmrPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.submitting.set(false);
  }

  protected toQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toQueue().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toQueue', error);
        this.submitting.set(false);
      },
    });
  }

  protected toRecords(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_basic_info.xhtml)
    this.patientControllerApi.toRecords().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toRecords', error);
        this.submitting.set(false);
      },
    });
  }
}
