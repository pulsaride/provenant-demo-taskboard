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
import { AmpControllerApi } from '../api/amp-controller.api';
import { AtmControllerApi } from '../api/atm-controller.api';
import { DiagnosisControllerApi } from '../api/diagnosis-controller.api';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';
import { VmpControllerApi } from '../api/vmp-controller.api';
import { VtmControllerApi } from '../api/vtm-controller.api';

@Component({
  selector: 'app-emr-reports-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">EMR Analytics</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListInstitutionEncounters()" [disabled]="submitting()">List Visits</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="listAllEncounters()" [disabled]="submitting()">Daily Visits</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListDiagnoses()" [disabled]="submitting()">Diagnosis</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListAllVtms()" [disabled]="submitting()">Generic Names (VTMs)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListAllAtms()" [disabled]="submitting()">Trade Names (ATMs)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListAllVmps()" [disabled]="submitting()">Product Names (VMPs)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListAllAmps()" [disabled]="submitting()">Items (AMPs)</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToListInstitutionEncounters()" [disabled]="submitting()">List Visits </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="listAllEncounters()" [disabled]="submitting()">Daily Visits </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToListDiagnoses()" [disabled]="submitting()">Diagnosis</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToListAllVtms()" [disabled]="submitting()">Generic Names (VTMs)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToListAllAtms()" [disabled]="submitting()">Trade Names (ATMs)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToListAllVmps()" [disabled]="submitting()">Product Names (VMPs)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToListAllAmps()" [disabled]="submitting()">Items (AMPs)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=w-100 event=action) bound to patientEncounterController.navigateToListInstitutionEncounters: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to patientEncounterController.listAllEncounters: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to diagnosisController.navigateToListDiagnoses: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to vtmController.navigateToListAllVtms: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to atmController.navigateToListAllAtms: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to vmpController.navigateToListAllVmps: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to ampController.navigateToListAllAmps: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class EmrReportsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly ampControllerApi: AmpControllerApi,
    private readonly atmControllerApi: AtmControllerApi,
    private readonly diagnosisControllerApi: DiagnosisControllerApi,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
    private readonly vmpControllerApi: VmpControllerApi,
    private readonly vtmControllerApi: VtmControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-reports-index-xhtml~1');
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
    // TODO(nav): every outcome of this action leads to /clinical-reports-all-opd-visits; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/emr/reports/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToListDiagnoses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.diagnosisControllerApi.navigateToListDiagnoses().subscribe({
      next: () => {
        void this.router.navigateByUrl('/reports-diagnoses');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListDiagnoses', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllVtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vtmControllerApi.navigateToListAllVtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vtms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllVtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllAtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/emr/reports/atms?faces-redirect=trues" unresolved: unsupported_query_parameter (source: src/main/webapp/emr/reports/index.xhtml)
    this.atmControllerApi.navigateToListAllAtms().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllAtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllVmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.navigateToListAllVmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllVmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllAmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.navigateToListAllAmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/amps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllAmps', error);
        this.submitting.set(false);
      },
    });
  }
}
