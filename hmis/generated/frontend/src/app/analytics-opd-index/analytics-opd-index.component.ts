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
import { BillPackageMedicalControllerApi } from '../api/bill-package-medical-controller.api';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CommonReportApi } from '../api/common-report.api';
import { LabReportSearchByInstitutionControllerApi } from '../api/lab-report-search-by-institution-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { OpdPreBillReportControllerApi } from '../api/opd-pre-bill-report-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-analytics-opd-index',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">OPD Analytics</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToShiftEndSummary()" [disabled]="submitting()">Cashier Shift End Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDayEndSummary()" [disabled]="submitting()">Day End Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDepartmentAllCashierReport()" [disabled]="submitting()">Department All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Department All Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCashierReport()" [disabled]="submitting()">Cashier Report (Using Receipt No.)</button>
                <button type="button" (click)="recreteModal2()" [disabled]="submitting()">Cashier Report (Using Receipt No.)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDepartmentAllCashierReport()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAllCashierReportUsingReciptNo()" [disabled]="submitting()">All Cashier Report (Using Receipt No.)</button>
                <button type="button" (click)="recreteModal2()" [disabled]="submitting()">All Cashier Report (Using Receipt No.)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAllCashierSummary()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryAllTotalOnlyWithoutPro()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdSearchUserBills()" [disabled]="submitting()">Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierItemCountByUser()" [disabled]="submitting()">Cashier Service Count Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillTypeSummery()" [disabled]="submitting()">Bill Type Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Batch Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Bill Item List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBillPayments()" [disabled]="submitting()">Bill Payments</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpdPackage()" [disabled]="submitting()">Package Detail Report - By Bill Items</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Package Detail Report - By Bill Items</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpdPackageBill()" [disabled]="submitting()">Package Detail Report - By Bills</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Package Detail Report - By Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatToopdSearchProfessionalPaymentDue1()" [disabled]="submitting()">OPD Doctor Payments and Due</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments and Due</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatToReportDoctorPaymentOpd()" [disabled]="submitting()">OPD Doctor Payments(By Bill Item)</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments(By Bill Item)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatToReportDoctorPaymentOpdByBill()" [disabled]="submitting()">OPD Doctor Payments(By Bill)</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments(By Bill)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportIncomeWithoutCreditByInstitution()" [disabled]="submitting()">Handover Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatToReportLabHandOverByDateSummery()" [disabled]="submitting()">Handover Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedUserByBillType()" [disabled]="submitting()">Summary By Bill Type</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBillReport()" [disabled]="submitting()">List of Bills Raised</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpdBillPaymentSheame()" [disabled]="submitting()">OPD Payment Scheme Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpdBillsForVat()" [disabled]="submitting()">OPD VAT 15%</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedByUser()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryByUser()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryByDepartmentwise()" [disabled]="submitting()">Department - wise Income</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedByUserPayment()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryByUserPayment()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryAll()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">All Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryAllTotalOnly()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToShiftEndSummary()" [disabled]="submitting()">Cashier Shift End Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToDayEndSummary()" [disabled]="submitting()">Day End Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToDepartmentAllCashierReport()" [disabled]="submitting()">Department All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Department All Cashier Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToCashierReport()" [disabled]="submitting()">Cashier Report (Using Receipt No.)</button>
                <button type="button" (click)="recreteModal2()" [disabled]="submitting()">Cashier Report (Using Receipt No.)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToDepartmentAllCashierReport()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToAllCashierReportUsingReciptNo()" [disabled]="submitting()">All Cashier Report (Using Receipt No.)</button>
                <button type="button" (click)="recreteModal2()" [disabled]="submitting()">All Cashier Report (Using Receipt No.)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToAllCashierSummary()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummeryAllTotalOnlyWithoutPro()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdSearchUserBills()" [disabled]="submitting()">Bill List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToReportCashierItemCountByUser()" [disabled]="submitting()">Cashier Service Count Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToBillTypeSummery()" [disabled]="submitting()">Bill Type Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Batch Bill List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Bill List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdBatchBillList()" [disabled]="submitting()">Bill Item List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdBillPayments()" [disabled]="submitting()">Bill Payments</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToReportOpdPackage()" [disabled]="submitting()">Package Detail Report - By Bill Items</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Package Detail Report - By Bill Items</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportOpdPackageBill()" [disabled]="submitting()">Package Detail Report - By Bills</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Package Detail Report - By Bills</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigatToopdSearchProfessionalPaymentDue1()" [disabled]="submitting()">OPD Doctor Payments and Due</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments and Due</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigatToReportDoctorPaymentOpd()" [disabled]="submitting()">OPD Doctor Payments(By Bill Item)</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments(By Bill Item)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigatToReportDoctorPaymentOpdByBill()" [disabled]="submitting()">OPD Doctor Payments(By Bill)</button>
                <button type="button" (click)="makeListNull2()" [disabled]="submitting()">OPD Doctor Payments(By Bill)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToReportIncomeWithoutCreditByInstitution()" [disabled]="submitting()">Handover Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigatToReportLabHandOverByDateSummery()" [disabled]="submitting()">Handover Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierDetailedUserByBillType()" [disabled]="submitting()">Summary By Bill Type</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToOpdBillReport()" [disabled]="submitting()">List of Bills Raised</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportOpdBillPaymentSheame()" [disabled]="submitting()">OPD Payment Scheme Bills</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportOpdBillsForVat()" [disabled]="submitting()">OPD VAT 15%</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierDetailedByUser()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierSummeryByUser()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierSummeryByDepartmentwise()" [disabled]="submitting()">Department - wise Income</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierDetailedByUserPayment()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Cashier Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierSummeryByUserPayment()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierSummeryAll()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">All Cashier Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton600600" (click)="navigateToReportCashierSummeryAllTotalOnly()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">All Cashier Summary Without Professional</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/channel-booking-user-performance">channel-booking-user-performance</button>
      <button type="button" routerLink="/opd-income">opd-income</button>
      <button type="button" routerLink="/service-count">service-count</button>
      <button type="button" routerLink="/service-count-doctor-wise">service-count-doctor-wise</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:788: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AnalyticsOpdIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly billPackageMedicalControllerApi: BillPackageMedicalControllerApi,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
    private readonly commonReportApi: CommonReportApi,
    private readonly labReportSearchByInstitutionControllerApi: LabReportSearchByInstitutionControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly opdPreBillReportControllerApi: OpdPreBillReportControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-analytics-opd-index-xhtml');
  }

  protected navigateToShiftEndSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToShiftEndSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/shift-end-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToShiftEndSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDayEndSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToDayEndSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-day-end-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDayEndSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentAllCashierReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToDepartmentAllCashierReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-report-cashier-summery-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentAllCashierReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for recreteModal — see eir::uir's module docs
    console.warn("recreteModal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCashierReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToCashierReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-detailed-by-user-by-reciptno');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreteModal2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for recreteModal2 — see eir::uir's module docs
    console.warn("recreteModal2: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAllCashierReportUsingReciptNo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/reportCashier/report_cashier_summery_by_user_by_reciptno.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/analytics/opd/index.xhtml)
    this.cashierReportControllerApi.navigateToAllCashierReportUsingReciptNo().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllCashierReportUsingReciptNo', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToAllCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-report-cashier-summery-all-total-only');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryAllTotalOnlyWithoutPro(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportCashierSummeryAllTotalOnlyWithoutPro().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-summery-all-total-only-without-pro');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryAllTotalOnlyWithoutPro', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdSearchUserBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToOpdSearchUserBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-search-user-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdSearchUserBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierItemCountByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportCashierItemCountByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-item-count-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierItemCountByUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillTypeSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToBillTypeSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-type-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillTypeSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdBatchBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdBillControllerApi.navigateToOpdBatchBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-batch-bill-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdBatchBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdBillPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdBillControllerApi.navigateToOpdBillPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-bill-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdBillPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportOpdPackage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billPackageMedicalControllerApi.navigateToReportOpdPackage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-opd-package');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportOpdPackage', error);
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

  protected navigateToReportOpdPackageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billPackageMedicalControllerApi.navigateToReportOpdPackageBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-opd-package-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportOpdPackageBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToopdSearchProfessionalPaymentDue1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToopdSearchProfessionalPaymentDue1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-opd-search-professional-payment-due-1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToopdSearchProfessionalPaymentDue1', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeListNull2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull2().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeListNull2', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToReportDoctorPaymentOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToReportDoctorPaymentOpd().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-doctor-payment-opd');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToReportDoctorPaymentOpd', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToReportDoctorPaymentOpdByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigatToReportDoctorPaymentOpdByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-doctor-payment-opd-by-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToReportDoctorPaymentOpdByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportIncomeWithoutCreditByInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportIncomeWithoutCreditByInstitution().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-report-income-without-credit-by-institution');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportIncomeWithoutCreditByInstitution', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatToReportLabHandOverByDateSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.labReportSearchByInstitutionControllerApi.navigatToReportLabHandOverByDateSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-lab-hand-over-by-date-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatToReportLabHandOverByDateSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierDetailedUserByBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportCashierDetailedUserByBillType().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-detailed-user-by-bill-type');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierDetailedUserByBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdBillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToOpdBillReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-bill-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdBillReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportOpdBillPaymentSheame(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportOpdBillPaymentSheame().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-opd-bill-payment-sheame');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportOpdBillPaymentSheame', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportOpdBillsForVat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.navigateToReportOpdBillsForVat().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-report-opd-bills-for-vat');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportOpdBillsForVat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierDetailedByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierDetailedByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-bill-fee-payment-report-cashier-detailed-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierDetailedByUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierSummeryByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-bill-fee-payment-report-cashier-summery-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryByUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryByDepartmentwise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierSummeryByDepartmentwise().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-summery-departmentwise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryByDepartmentwise', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierDetailedByUserPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillReportControllerApi.navigateToReportCashierDetailedByUserPayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-detailed-by-user-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierDetailedByUserPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryByUserPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillReportControllerApi.navigateToReportCashierSummeryByUserPayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-summery-by-user-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryByUserPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillReportControllerApi.navigateToReportCashierSummeryAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-bill-fee-payment-report-cashier-summery-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummeryAllTotalOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillReportControllerApi.navigateToReportCashierSummeryAllTotalOnly().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-cashier-bill-fee-payment-report-cashier-summery-all-total-only');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummeryAllTotalOnly', error);
        this.submitting.set(false);
      },
    });
  }
}
