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
import { CourierControllerApi } from '../api/courier-controller.api';

@Component({
  selector: 'app-collecting-centre-courier-index',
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
        <div>
          <div class="row">
            <div class="col-12 d-flex gap-3 m-2 justify-content-center">
              <button type="button" (click)="navigateToCourierCollectSamples()" [disabled]="submitting()">Collect Samples </button>
              <button type="button" (click)="navigateToCourierHandoverSamplesToLab()" [disabled]="submitting()">Handover Samples to Lab </button>
              <button type="button" (click)="navigateToCourierViewReports()" [disabled]="submitting()">Patient Sample Status </button>
              <button type="button" (click)="navigateToCourierPrintReports()" [disabled]="submitting()">Print Lab Reports </button>
              <button type="button" (click)="navigateToCourierViewStatistics()" [disabled]="submitting()">View Statistics </button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToCourierViewCCReports()" [disabled]="submitting()">Collecting Centre Reports</button>
              <button type="button" (click)="navigateToCourierViewReciptReports()" [disabled]="submitting()">View Recipt Reports</button>
              <button type="button" (click)="navigateToCourierViewPaymentReports()" [disabled]="submitting()">View Payment Reports</button>
            </div>
          </div>
          <div class="row">
            <div class="col-12"></div>
          </div>
        </div>
      }
    </form>
  `,
})
export class CollectingCentreCourierIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly courierControllerApi: CourierControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-courier-index-xhtml');
  }

  protected navigateToCourierCollectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierCollectSamples().subscribe({
      next: () => {
        void this.router.navigateByUrl('/courier-collect-samples');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierCollectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierHandoverSamplesToLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierHandoverSamplesToLab().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-samples-to-lab');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierHandoverSamplesToLab', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierViewReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierViewReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-reports');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierViewReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierPrintReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/courier/index.xhtml)
    this.courierControllerApi.navigateToCourierPrintReports().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierPrintReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierViewStatistics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierViewStatistics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-statistics');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierViewStatistics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierViewCCReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierViewCCReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/courier-report-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierViewCCReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierViewReciptReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierViewReciptReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-recipt-reports-c');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierViewReciptReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCourierViewPaymentReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierViewPaymentReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-payment-reports');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierViewPaymentReports', error);
        this.submitting.set(false);
      },
    });
  }
}
