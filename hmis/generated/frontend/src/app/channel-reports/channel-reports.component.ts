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
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-channel-reports',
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
        <button type="button" (click)="navigateToChannlingSessionCount()" [disabled]="submitting()">Session Counts</button>
        <button type="button" (click)="navigateToChannlingDoctorCount()" [disabled]="submitting()">Doctor Counts</button>
        <button type="button" (click)="navigateToCategorySessionCount()" [disabled]="submitting()">Category Counts</button>
        <button type="button" (click)="navigateToOnlineBookings()" [disabled]="submitting()">Online Bookings</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Category Counts</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Channel Hospital Income With Doc Fee</button>
        <button type="button" (click)="navigateToChannelIncomeReport()" [disabled]="submitting()">Channel Income</button>
        <button type="button" (click)="navigateToFutureIncomeForChanneling()" [disabled]="submitting()">Channel Income Daily Summery</button>
        <button type="button" (click)="navigateToServiceCategoryWiseIncomeForChanneling()" [disabled]="submitting()">Service Category User Shift Wise</button>
        <button type="button" (click)="navigateToIncomeForAgentBookings()" [disabled]="submitting()">Income With Agent Bookings</button>
        <button type="button" (click)="navigateToIncomeForScanning()" [disabled]="submitting()">Income For Scanning Session</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Channel Patient Counts(34)</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Channel Hospital Income</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Channel Hospital Income With Doc Fee</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Bill Summary()</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Bill Summary(Special)</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">Card Summary Report</button>
        <button type="button" (click)="clearWithDefultValue()" [disabled]="submitting()">BTT By Percentage</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Entered Shedule Report</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Entered Shedule Report Summary</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">All My Booking Detail List</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">All Agent Booking Detail List</button>
        <button type="button" (click)="clearAll()" [disabled]="submitting()">All Bill Detail By Payment Methord</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Chanel Staff Booking Detail Report</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Chanel Staff Booking Summary Report</button>
      }
      <button type="button" routerLink="/agent-channel-bookings">agent-channel-bookings</button>
      <button type="button" routerLink="/channel-all-doctor-bookings">channel-all-doctor-bookings</button>
      <button type="button" routerLink="/channel-card-summery-report">channel-card-summery-report</button>
      <button type="button" routerLink="/channel-doctor-view-today-all">channel-doctor-view-today-all</button>
      <button type="button" routerLink="/channel-doctor-view-today-all-1">channel-doctor-view-today-all-1</button>
      <button type="button" routerLink="/channel-payment-report">channel-payment-report</button>
      <button type="button" routerLink="/channel-payment-report-by-date">channel-payment-report-by-date</button>
      <button type="button" routerLink="/channel-payment-report-by-session">channel-payment-report-by-session</button>
      <button type="button" routerLink="/channel-report-absent-patients">channel-report-absent-patients</button>
      <button type="button" routerLink="/channel-report-agent-balance">channel-report-agent-balance</button>
      <button type="button" routerLink="/channel-report-agent-channels">channel-report-agent-channels</button>
      <button type="button" routerLink="/channel-report-agent-details">channel-report-agent-details</button>
      <button type="button" routerLink="/channel-report-agent-history">channel-report-agent-history</button>
      <button type="button" routerLink="/channel-report-agent-history-1">channel-report-agent-history-1</button>
      <button type="button" routerLink="/channel-report-agent-history-2">channel-report-agent-history-2</button>
      <button type="button" routerLink="/channel-report-agent-payment-bill">channel-report-agent-payment-bill</button>
      <button type="button" routerLink="/channel-report-agent-referece-book">channel-report-agent-referece-book</button>
      <button type="button" routerLink="/channel-report-agent-referece-book-1">channel-report-agent-referece-book-1</button>
      <button type="button" routerLink="/channel-report-agent-wise-channel-total">channel-report-agent-wise-channel-total</button>
      <button type="button" routerLink="/channel-report-agent-wise-channel-total-summery">channel-report-agent-wise-channel-total-summery</button>
      <button type="button" routerLink="/channel-report-all-bills">channel-report-all-bills</button>
      <button type="button" routerLink="/channel-report-all-bills-for-vat-1">channel-report-all-bills-for-vat-1</button>
      <button type="button" routerLink="/channel-report-all-booking">channel-report-all-booking</button>
      <button type="button" routerLink="/channel-report-all-booking-special">channel-report-all-booking-special</button>
      <button type="button" routerLink="/channel-report-area-with-count">channel-report-area-with-count</button>
      <button type="button" routerLink="/channel-report-bill-session-1">channel-report-bill-session-1</button>
      <button type="button" routerLink="/channel-report-by-bill-class">channel-report-by-bill-class</button>
      <button type="button" routerLink="/channel-report-by-bill-class-by-user">channel-report-by-bill-class-by-user</button>
      <button type="button" routerLink="/channel-report-by-bill-class-by-user-by-payment-methord">channel-report-by-bill-class-by-user-by-payment-methord</button>
      <button type="button" routerLink="/channel-report-by-consultant">channel-report-by-consultant</button>
      <button type="button" routerLink="/channel-report-by-counts-for-doctors-daily">channel-report-by-counts-for-doctors-daily</button>
      <button type="button" routerLink="/channel-report-by-counts-for-doctors-ordered">channel-report-by-counts-for-doctors-ordered</button>
      <button type="button" routerLink="/channel-report-by-fee">channel-report-by-fee</button>
      <button type="button" routerLink="/channel-report-by-fee-1">channel-report-by-fee-1</button>
      <button type="button" routerLink="/channel-report-cashier-summery-date">channel-report-cashier-summery-date</button>
      <button type="button" routerLink="/channel-report-cashier-summery-date-created">channel-report-cashier-summery-date-created</button>
      <button type="button" routerLink="/channel-report-cashier-summery-date-created-summery">channel-report-cashier-summery-date-created-summery</button>
      <button type="button" routerLink="/channel-report-channel-shedule">channel-report-channel-shedule</button>
      <button type="button" routerLink="/channel-report-channel-shedule-sumery">channel-report-channel-shedule-sumery</button>
      <button type="button" routerLink="/channel-report-consultant-month-count">channel-report-consultant-month-count</button>
      <button type="button" routerLink="/channel-report-consultant-month-count-1">channel-report-consultant-month-count-1</button>
      <button type="button" routerLink="/channel-report-department-wise-bills">channel-report-department-wise-bills</button>
      <button type="button" routerLink="/channel-report-doctor-leave">channel-report-doctor-leave</button>
      <button type="button" routerLink="/channel-report-monthly-all-vat">channel-report-monthly-all-vat</button>
      <button type="button" routerLink="/channel-report-patient-count">channel-report-patient-count</button>
      <button type="button" routerLink="/channel-report-patient-count-income">channel-report-patient-count-income</button>
      <button type="button" routerLink="/channel-report-patient-count-income-with-doc">channel-report-patient-count-income-with-doc</button>
      <button type="button" routerLink="/channel-report-scan-channel-count">channel-report-scan-channel-count</button>
      <button type="button" routerLink="/channel-report-speciality-wise">channel-report-speciality-wise</button>
      <button type="button" routerLink="/channel-report-specility-month-count">channel-report-specility-month-count</button>
      <button type="button" routerLink="/channel-report-staff-booking-summery">channel-report-staff-booking-summery</button>
      <button type="button" routerLink="/channel-report-staff-wise-patient-count">channel-report-staff-wise-patient-count</button>
      <button type="button" routerLink="/channel-unpaid-report">channel-unpaid-report</button>
      <button type="button" routerLink="/channel-user-wise-summery">channel-user-wise-summery</button>
      <button type="button" routerLink="/daily-refund-bill-report">daily-refund-bill-report</button>
      <button type="button" routerLink="/income-from-card-payments">income-from-card-payments</button>
      <button type="button" routerLink="/report-cashier-summery-with-fee-type">report-cashier-summery-with-fee-type</button>
      <button type="button" routerLink="/report-cashier-vise-count">report-cashier-vise-count</button>
      <button type="button" routerLink="/report-cashier-vise-count-1">report-cashier-vise-count-1</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:981: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelReportsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/channel/channel_report_staff_booking_detai?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_reports.xhtml@27749)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-reports-xhtml');
  }

  protected navigateToChannlingSessionCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.navigateToChannlingSessionCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-session-counts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannlingSessionCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannlingDoctorCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.navigateToChannlingDoctorCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-doctor-counts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannlingDoctorCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCategorySessionCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.navigateToCategorySessionCount().subscribe({
      next: () => {
        void this.router.navigateByUrl('/category-session-counts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCategorySessionCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOnlineBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.navigateToOnlineBookings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/online-session-booking-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOnlineBookings', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.clearAll().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelIncomeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToChannelIncomeReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-income');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelIncomeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFutureIncomeForChanneling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.navigateToFutureIncomeForChanneling().subscribe({
      next: () => {
        void this.router.navigateByUrl('/income-with-summery-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFutureIncomeForChanneling', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToServiceCategoryWiseIncomeForChanneling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.navigateToServiceCategoryWiseIncomeForChanneling().subscribe({
      next: () => {
        void this.router.navigateByUrl('/service-category-list-by-user-shift');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToServiceCategoryWiseIncomeForChanneling', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIncomeForAgentBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.navigateToIncomeForAgentBookings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/income-with-agent-bookings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIncomeForAgentBookings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIncomeForScanning(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.navigateToIncomeForScanning().subscribe({
      next: () => {
        void this.router.navigateByUrl('/income-for-scanning-bookings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIncomeForScanning', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearWithDefultValue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTemplateControllerApi.clearWithDefultValue().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearWithDefultValue', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
