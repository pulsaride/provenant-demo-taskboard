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
import { DocumentTemplateControllerApi } from '../api/document-template-controller.api';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';

@Component({
  selector: 'app-emr-settings-index',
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
          <div class="card">
            <div class="card-header">
              <h2>Document Templates</h2>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-3">
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" (click)="navigateToAddNewUserDocumentTemplate()" [disabled]="submitting()">Add new Document Template </button>
                  <button type="button" (click)="navigateToListUserDocumentTemplate()" [disabled]="submitting()">List Document Templates </button>
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" class="btn btn-primary mb-2" (click)="navigateToListInstitutionEncounters()" [disabled]="submitting()">Diagnoses </button>
                  <button type="button" class="btn btn-primary mb-2" (click)="listAllEncounters()" [disabled]="submitting()">Medicines </button>
                </div>
                <div class="col-md-9"></div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class EmrSettingsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly documentTemplateControllerApi: DocumentTemplateControllerApi,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-settings-index-xhtml');
  }

  protected navigateToAddNewUserDocumentTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToAddNewUserDocumentTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewUserDocumentTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListUserDocumentTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToListUserDocumentTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListUserDocumentTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListInstitutionEncounters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientEncounterControllerApi.navigateToListInstitutionEncounters().subscribe({
      next: () => {
        void this.router.navigateByUrl('/visits');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListInstitutionEncounters', error);
        this.submitting.set(false);
      },
    });
  }

  protected listAllEncounters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: patientEncounterController.listAllEncounters
    // business logic not yet extracted for listAllEncounters — see eir::uir's module docs
    console.warn("listAllEncounters: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /clinical-reports-all-opd-visits; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/emr/settings/index.xhtml)
    this.submitting.set(false);
  }
}
