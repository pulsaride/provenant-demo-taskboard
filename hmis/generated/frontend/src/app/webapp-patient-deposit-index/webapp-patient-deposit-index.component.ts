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
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { PatientDepositBalanceReportControllerApi } from '../api/patient-deposit-balance-report-controller.api';
import { PatientDepositControllerApi } from '../api/patient-deposit-controller.api';
import { PatientDepositHistoryControllerApi } from '../api/patient-deposit-history-controller.api';
import { PatientDepositHistoryReportControllerApi } from '../api/patient-deposit-history-report-controller.api';
import { PatientDepositSearchControllerApi } from '../api/patient-deposit-search-controller.api';
import { PatientSpecificDepositBalanceReportControllerApi } from '../api/patient-specific-deposit-balance-report-controller.api';
import { PatientSpecificDepositHistoryReportControllerApi } from '../api/patient-specific-deposit-history-report-controller.api';

@Component({
  selector: 'app-webapp-patient-deposit-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Deposit Management</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAddNewPatientDeposit()" [disabled]="submitting()">Accept Patient Deposits</button>
                <button type="button" (click)="navigateToPatientDepositSearch()" [disabled]="submitting()">Search Patient Deposits</button>
                <button type="button" (click)="navigateToReturnPatientDeposit()" [disabled]="submitting()">Return Patient Deposits</button>
                <button type="button" (click)="navigateToPatientDepositReturnSearch()" [disabled]="submitting()">Search Patient Deposit Returns</button>
                <button type="button" (click)="navigateToPatientDepositHistory()" [disabled]="submitting()">Patient Deposit History</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Patient Deposit Receive</button>
                <button type="button" (click)="navigateToPayToCollectingCentre()" [disabled]="submitting()">Search Patient Deposit Transfers</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPatientDepositBalanceReport()" [disabled]="submitting()">Patient Deposit Balances</button>
                <button type="button" (click)="navigateToPatientSpecificDepositBalanceReport()" [disabled]="submitting()">Patient Deposit Balance - By Patient</button>
                <button type="button" (click)="navigateToPatientDepositHistoriesReport()" [disabled]="submitting()">Patient Deposit Histories</button>
                <button type="button" (click)="navigateToPatientSpecificDepositHistoriesReport()" [disabled]="submitting()">Patient Deposit Histories - By Patient</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:747: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappPatientDepositIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly institutionControllerApi: InstitutionControllerApi,
    private readonly patientDepositBalanceReportControllerApi: PatientDepositBalanceReportControllerApi,
    private readonly patientDepositControllerApi: PatientDepositControllerApi,
    private readonly patientDepositHistoryControllerApi: PatientDepositHistoryControllerApi,
    private readonly patientDepositHistoryReportControllerApi: PatientDepositHistoryReportControllerApi,
    private readonly patientDepositSearchControllerApi: PatientDepositSearchControllerApi,
    private readonly patientSpecificDepositBalanceReportControllerApi: PatientSpecificDepositBalanceReportControllerApi,
    private readonly patientSpecificDepositHistoryReportControllerApi: PatientSpecificDepositHistoryReportControllerApi,
  ) {}
  // TODO(nav): outcome "/patient_deposit/report_collecting_center_referece_book?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/patient_deposit/index.xhtml@4095)
  // TODO(nav): outcome "/patient_deposit/cc_update_credit_limit?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/patient_deposit/index.xhtml@4692)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-patient-deposit-index-xhtml');
  }

  protected navigateToAddNewPatientDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/index.xhtml)
    // TODO(nav): outcome "/patient_deposit/receive?faces-redirect=true" -> /patient-deposit-receive; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/index.xhtml)
    this.patientDepositControllerApi.navigateToAddNewPatientDeposit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewPatientDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientDepositSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositSearchControllerApi.navigateToPatientDepositSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-deposit-patient-deposit-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDepositSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnPatientDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/index.xhtml)
    // TODO(nav): outcome "/patient_deposit/pay?faces-redirect=true" -> /patient-deposit-pay; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/index.xhtml)
    this.patientDepositControllerApi.navigateToReturnPatientDeposit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReturnPatientDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientDepositReturnSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositSearchControllerApi.navigateToPatientDepositReturnSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-deposit-return-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDepositReturnSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientDepositHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositHistoryControllerApi.navigateToPatientDepositHistory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-deposit-history');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDepositHistory', error);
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
    this.institutionControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPayToCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: collectingCentreController.navigateToPayToCollectingCentre
    // business logic not yet extracted for navigateToPayToCollectingCentre — see eir::uir's module docs
    console.warn("navigateToPayToCollectingCentre: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pay-collecting-centre; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/patient_deposit/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPatientDepositBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositBalanceReportControllerApi.navigateToPatientDepositBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-deposit-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDepositBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientSpecificDepositBalanceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientSpecificDepositBalanceReportControllerApi.navigateToPatientSpecificDepositBalanceReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-specific-deposit-balance-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientSpecificDepositBalanceReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientDepositHistoriesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositHistoryReportControllerApi.navigateToPatientDepositHistoriesReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-deposit-histories-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDepositHistoriesReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientSpecificDepositHistoriesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientSpecificDepositHistoryReportControllerApi.navigateToPatientSpecificDepositHistoriesReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-specific-deposit-histories-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientSpecificDepositHistoriesReport', error);
        this.submitting.set(false);
      },
    });
  }
}
