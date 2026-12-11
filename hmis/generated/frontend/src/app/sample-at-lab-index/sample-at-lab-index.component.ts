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
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-sample-at-lab-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Sample Management at Lab</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2" id="first-column">
                <div class="d-grid gap-2">
                  <button type="button" (click)="navigateToGenerateBarcodesForLab()" [disabled]="submitting()">Generate Barcodes for lab </button>
                  <button type="button" (click)="navigateToCollectSamples()" [disabled]="submitting()">Collect Samples </button>
                  <button type="button" (click)="navigateToAcceptSamples()" [disabled]="submitting()">Accept Samples </button>
                  <button type="button" (click)="navigateToAcceptSamples()" [disabled]="submitting()">Change Analyzer </button>
                  <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                  <button type="button" (click)="navigateToRejectSamples()" [disabled]="submitting()">Reject Samples </button>
                  <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                  <button type="button" (click)="navigateToRevertSamples()" [disabled]="submitting()">Revert Samples </button>
                  <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                  <button type="button" (click)="navigateToDivideSamples()" [disabled]="submitting()">Divide Samples </button>
                </div>
              </div>
              <div id="second-column" class="col-9"></div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class SampleAtLabIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-sample-at-lab-index-xhtml');
  }

  protected navigateToGenerateBarcodesForLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToGenerateBarcodesForLab().subscribe({
      next: () => {
        void this.router.navigateByUrl('/generate-barcodes-for-lab');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGenerateBarcodesForLab', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToCollectSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/samples-to-collect');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAcceptSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToAcceptSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/accept-samples');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAcceptSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRejectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToRejectSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/reject-samples');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRejectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRevertSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToRevertSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/revert-samples');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRevertSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDivideSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToDivideSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/divide-samples');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDivideSamples', error);
        this.submitting.set(false);
      },
    });
  }
}
