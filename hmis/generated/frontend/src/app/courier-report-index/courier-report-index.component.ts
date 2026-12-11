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
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-courier-report-index',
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
        <div class="row">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <button type="button" (click)="navigateToCourierLabReportsPrint()" [disabled]="submitting()">Courier Lab Reports Print</button>
          <button type="button" (click)="navigateToCCReportsPrint()" [disabled]="submitting()">1. Collection Center Reports Print</button>
          <button type="button" (click)="navigateToCCCurrentBalanceReport()" [disabled]="submitting()">2. Collection Center Current Balance</button>
          <button type="button" (click)="navigateToCCBalanceReport()" [disabled]="submitting()">2. Collection Center Balance</button>
          <button type="button" (click)="navigateToCCReceiptReport()" [disabled]="submitting()">3. Collection Center Receipt</button>
          <button type="button" (click)="navigateToCCBillWiseDetailReport()" [disabled]="submitting()">4. Collection Center Bill Wise Detail</button>
          <button type="button" (click)="navigateToCCWiseInvoiceListReport()" [disabled]="submitting()">5. Collection Center Wise Invoice List</button>
          <button type="button" (click)="navigateToCCStatementReport()" [disabled]="submitting()">6. Collection Center Statement</button>
          <button type="button" (click)="navigateToCCWiseSummaryReport()" [disabled]="submitting()">7. Collection Center Wise Summary</button>
          <button type="button" (click)="navigateToTestWiseCountReport()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
          <button type="button" (click)="makeNull()" [disabled]="submitting()">8. Collection Center Test Wise Count</button>
          <button type="button" (click)="navigateToCCRouteAnalysisReport()" [disabled]="submitting()">9. Route Analysis</button>
          <button type="button" (click)="navigateToCCBookReport()" [disabled]="submitting()">10. Collction Centre Book</button>
          <button type="button" (click)="navigateToCCBookWiseDetail()" [disabled]="submitting()">11. Collction Centre Book Wise Detail</button>
          <button type="button" (click)="navigateToCCInvestigationListReport()" [disabled]="submitting()">12. Collction Centre Investigation List</button>
          <button type="button" (click)="navigateToCCBillItemListReport()" [disabled]="submitting()">12. Collction Centre Bill Item List</button>
        </div>
      }
    </form>
  `,
})
export class CourierReportIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly courierControllerApi: CourierControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-courier-courier-report-index-xhtml');
  }

  protected navigateToCourierLabReportsPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCourierLabReportsPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/courier-lab-report-print');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCourierLabReportsPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCReportsPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCReportsPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-report-print');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCReportsPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCCurrentBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCCurrentBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-current-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCCurrentBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCReceiptReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCReceiptReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-recipt-reports');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCReceiptReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBillWiseDetailReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCBillWiseDetailReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-bill-wise-detail-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBillWiseDetailReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCWiseInvoiceListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCWiseInvoiceListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-wise-invoice-list-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCWiseInvoiceListReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCStatementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCStatementReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-statement-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCStatementReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCWiseSummaryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCWiseSummaryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-wise-summary-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCWiseSummaryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTestWiseCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToTestWiseCountReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-test-wise-count-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTestWiseCountReport', error);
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
    this.reportControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCRouteAnalysisReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCRouteAnalysisReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/route-analysis-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCRouteAnalysisReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBookReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCBookReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-center-book-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBookReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBookWiseDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCBookWiseDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collection-centre-book-wise-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBookWiseDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCInvestigationListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCInvestigationListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-investigation-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCInvestigationListReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCCBillItemListReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.courierControllerApi.navigateToCCBillItemListReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-bill-item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCBillItemListReport', error);
        this.submitting.set(false);
      },
    });
  }
}
