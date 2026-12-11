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
import { InwardReportDashboardControllerApi } from '../api/inward-report-dashboard-controller.api';

@Component({
  selector: 'app-dashboard',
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
            <div class="col-12 d-flex gap-3 m-4 justify-content-center">
              <button type="button" (click)="navigateToBedOccupencyDashboard()" [disabled]="submitting()">Bed Occupency </button>
              <button type="button" (click)="navigateToopdRevenueDashboard()" [disabled]="submitting()">Opd Revenue </button>
              <button type="button" (click)="navigateToDiscountDashboard()" [disabled]="submitting()">Discount </button>
              <button type="button" (click)="navigateToHRDashboard()" [disabled]="submitting()">HR </button>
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
export class DashboardComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportDashboardControllerApi: InwardReportDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-dashboard-dashboard-xhtml');
  }

  protected navigateToBedOccupencyDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportDashboardControllerApi.navigateToBedOccupencyDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bed-occupency-dashboard');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBedOccupencyDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToopdRevenueDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportDashboardControllerApi.navigateToopdRevenueDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-revenue-dashboard');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToopdRevenueDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscountDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportDashboardControllerApi.navigateToDiscountDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/discount-dashboard');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscountDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHRDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportDashboardControllerApi.navigateToHRDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-dashboard');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHRDashboard', error);
        this.submitting.set(false);
      },
    });
  }
}
