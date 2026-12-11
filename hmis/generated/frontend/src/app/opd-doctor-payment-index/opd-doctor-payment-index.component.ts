import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';
import { MiscellaneousStaffFeeControllerApi } from '../api/miscellaneous-staff-fee-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { StaffPaymentBillControllerApi } from '../api/staff-payment-bill-controller.api';

@Component({
  selector: 'app-opd-doctor-payment-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToViewOpdPayProfessionalPayments()" [disabled]="submitting()">Initiate Professional Payments</button>
        <button type="button" (click)="navigateToMiscellaneousFeeReport()" [disabled]="submitting()">Miscellaneous Fee Report</button>
        <button type="button" (click)="navigateToMiscellaneousBillReport()" [disabled]="submitting()">Miscellaneous Bill Report</button>
        <button type="button" (click)="navigateToViewOpdProfessionalPaymentsDue()" [disabled]="submitting()">Search Outstanding Professional Payments</button>
        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Outstanding Professional Payments</button>
        <button type="button" (click)="navigateToViewOpdProfessionalPaymentsDoneByUser()" [disabled]="submitting()">List Completed Professional Payments</button>
        <button type="button" (click)="makeListNull()" [disabled]="submitting()">List Completed Professional Payments</button>
      }
      <a routerLink="/miscellaneous-staff-fee">miscellaneous-staff-fee</a>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1068: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OpdDoctorPaymentIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly miscellaneousStaffFeeControllerApi: MiscellaneousStaffFeeControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly staffPaymentBillControllerApi: StaffPaymentBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-doctor-payment-index-xhtml');
  }

  protected navigateToViewOpdPayProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffPaymentBillControllerApi.navigateToViewOpdPayProfessionalPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-staff-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewOpdPayProfessionalPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMiscellaneousFeeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.miscellaneousStaffFeeControllerApi.navigateToMiscellaneousFeeReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/miscellaneous-fee-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMiscellaneousFeeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMiscellaneousBillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.miscellaneousStaffFeeControllerApi.navigateToMiscellaneousBillReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/miscellaneous-bill-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMiscellaneousBillReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewOpdProfessionalPaymentsDue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.navigateToViewOpdProfessionalPaymentsDue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-payments-opd-search-professional-payment-due');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewOpdProfessionalPaymentsDue', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewOpdProfessionalPaymentsDoneByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.navigateToViewOpdProfessionalPaymentsDoneByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-payments-opd-search-professional-payment-done');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewOpdProfessionalPaymentsDoneByUser', error);
        this.submitting.set(false);
      },
    });
  }
}
