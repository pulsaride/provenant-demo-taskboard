import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-patient-photo-capture',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex align-items-center justify-content-between">
                <div><label>Patient Profile Picture</label></div>
                <div>
                  <!-- TODO(ui_text): layout_incomplete_row -->
                  <button type="button" (click)="navigateToEmrEditPatient()" [disabled]="submitting()">Edit </button>
                  <button type="button" (click)="navigateToNewOpdVisitFromSearch()" [disabled]="submitting()">OPD Visit </button>
                  <button type="button" (click)="toEmrPatientProfile()" [disabled]="submitting()">Profile </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <div class="row">
                  <div class="col-6">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Capture Live Photo</label></span></div>
                      <div class="ui-panel-content"><!-- TODO(ui_text): command_text_not_carried --></div>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Current Patient Profile Picture</label></span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
                      </div>
                    </div>
                  </div>
                </div>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(widget): p:fileUpload bound to uploadedFile not emitted: widget_not_proven -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=btn btn-primary  event=action onclick=PF(&#39;pc&#39;).capture(); update=image) bound to offset:2968: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=btn btn-primary  event=action onclick=PF(&#39;pc&#39;).capture(); update=image) bound to offset:2968: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PatientPhotoCaptureComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-patient-photo-capture-xhtml');
  }

  protected navigateToEmrEditPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToEmrEditPatient().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-emr-patient');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmrEditPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewOpdVisitFromSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_photo_capture.xhtml)
    this.patientControllerApi.navigateToNewOpdVisitFromSearch().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewOpdVisitFromSearch', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_photo_capture.xhtml)
    this.submitting.set(false);
  }
}
