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
import { AnalysisControllerApi } from '../api/analysis-controller.api';
import { AuditEventControllerApi } from '../api/audit-event-controller.api';
import { BillSearchApi } from '../api/bill-search.api';
import { DrawerEntryControllerApi } from '../api/drawer-entry-controller.api';
import { EmailControllerApi } from '../api/email-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SmsControllerApi } from '../api/sms-controller.api';

@Component({
  selector: 'app-webapp-analytics-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Reports</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToIncomeBillCountReport()" [disabled]="submitting()">Income Bill Counts</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListShiftEndSummaries()" [disabled]="submitting()">Shift End Summaries</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Day End Summery</button>
                <button type="button" (click)="navigateToDayEndReport()" [disabled]="submitting()">Day End Summery</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillTypeList()" [disabled]="submitting()">Bill Type List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillList()" [disabled]="submitting()">Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillCountList()" [disabled]="submitting()">Bill Count List</button>
                <button type="button" (click)="resetAllFiltersExceptDateRange()" [disabled]="submitting()">Bill Count List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillItemList()" [disabled]="submitting()">Bill Item List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillFeeList()" [disabled]="submitting()">Bill Fee List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment List</button>
                <button type="button" (click)="navigateToBillPaymentList()" [disabled]="submitting()">Payment List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmaceuticalBillItemList()" [disabled]="submitting()">Pharmaceutical Bill Item List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPatientInvestigationList()" [disabled]="submitting()">Patient Investigation List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCancellationBillList()" [disabled]="submitting()">Cancellation Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReturnBillList()" [disabled]="submitting()">Return Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDownloadBillsAndBillItems()" [disabled]="submitting()">Download Bills </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDownloadBillsAndBillItems1()" [disabled]="submitting()">Download Bills and Bill Items</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDayEndSummary()" [disabled]="submitting()">Day End Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">User Bill Summary</button>
                <button type="button" (click)="navigateToUserFinancialTransactionSummaryByBill()" [disabled]="submitting()">User Bill Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary</button>
                <button type="button" (click)="navigateToAllFinancialTransactionSummary()" [disabled]="submitting()">Financial Transactions Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary by cashier</button>
                <button type="button" (click)="navigateToAllFinancialTransactionSummaryCashier()" [disabled]="submitting()">Financial Transactions Summary by cashier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Payment Method</button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryPaymentMethod()" [disabled]="submitting()">Financial Transactions Summary - Payment Method</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Cashiers</button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByUsers()" [disabled]="submitting()">Financial Transactions Summary - Cashiers</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Cashier Payment Method</button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByUserPayment()" [disabled]="submitting()">Financial Transactions Summary - Cashier Payment Method</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Department</button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByDepartment()" [disabled]="submitting()">Financial Transactions Summary - Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListOtherInstitutionBills()" [disabled]="submitting()">List of Bills of Other Institutions</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCashierDrawerEntry()" [disabled]="submitting()">Cashier Drawer History</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDailyBillTypeCounts()" [disabled]="submitting()">Daily Bill Type Counts</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdBillList()" [disabled]="submitting()">OPD Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdSummaryByItem()" [disabled]="submitting()">OPD Summary by Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToChannellingPaymentBillList()" [disabled]="submitting()">Channel Professional Payments By Payments</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToChannellingPaymentBillFeeList()" [disabled]="submitting()">Channel Professional Payments By Payment Items</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdPaymentBillList()" [disabled]="submitting()">OPD Professional Payment by Payment</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOpdPaymentBillFeeList()" [disabled]="submitting()">OPD Professional Payments By Payment Items</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToProfessionalPaymentBillList()" [disabled]="submitting()">Professional Payments by Payment</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStaffCreditBillList()" [disabled]="submitting()">Staff Credit Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToGeneralCreditBillList()" [disabled]="submitting()">Genaral Credit Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToSmsList()" [disabled]="submitting()">SMS List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToFailedSmsList()" [disabled]="submitting()">SMS Failed List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToSendSms()" [disabled]="submitting()">Sent SMS</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToEmailList()" [disabled]="submitting()">Email List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToFailedEmailList()" [disabled]="submitting()">Failed Emails</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToSendEmail()" [disabled]="submitting()">Send Email</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAuditEventList()" [disabled]="submitting()">Audit Event List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToIncomeBillCountReport()" [disabled]="submitting()">Income Bill Counts </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToListShiftEndSummaries()" [disabled]="submitting()">Shift End Summaries </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Day End Summery </button>
                <button type="button" (click)="navigateToDayEndReport()" [disabled]="submitting()">Day End Summery</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToBillTypeList()" [disabled]="submitting()">Bill Type List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToBillList()" [disabled]="submitting()">Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToBillCountList()" [disabled]="submitting()">Bill Count List </button>
                <button type="button" (click)="resetAllFiltersExceptDateRange()" [disabled]="submitting()">Bill Count List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToBillItemList()" [disabled]="submitting()">Bill Item List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToBillFeeList()" [disabled]="submitting()">Bill Fee List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment List </button>
                <button type="button" (click)="navigateToBillPaymentList()" [disabled]="submitting()">Payment List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToPharmaceuticalBillItemList()" [disabled]="submitting()">Pharmaceutical Bill Item List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToPatientInvestigationList()" [disabled]="submitting()">Patient Investigation List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToCancellationBillList()" [disabled]="submitting()">Cancellation Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToReturnBillList()" [disabled]="submitting()">Return Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToDownloadBillsAndBillItems()" [disabled]="submitting()">Download Bills  </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToDownloadBillsAndBillItems1()" [disabled]="submitting()">Download Bills and Bill Items </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToDayEndSummary()" [disabled]="submitting()">Day End Summary </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">User Bill Summary </button>
                <button type="button" (click)="navigateToUserFinancialTransactionSummaryByBill()" [disabled]="submitting()">User Bill Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary </button>
                <button type="button" (click)="navigateToAllFinancialTransactionSummary()" [disabled]="submitting()">Financial Transactions Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary by cashier </button>
                <button type="button" (click)="navigateToAllFinancialTransactionSummaryCashier()" [disabled]="submitting()">Financial Transactions Summary by cashier</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Payment Method </button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryPaymentMethod()" [disabled]="submitting()">Financial Transactions Summary - Payment Method</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Cashiers </button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByUsers()" [disabled]="submitting()">Financial Transactions Summary - Cashiers</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Cashier Payment Method </button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByUserPayment()" [disabled]="submitting()">Financial Transactions Summary - Cashier Payment Method</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Financial Transactions Summary - Department </button>
                <button type="button" (click)="navigateToFinancialTransactionSummaryByDepartment()" [disabled]="submitting()">Financial Transactions Summary - Department</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToListOtherInstitutionBills()" [disabled]="submitting()">List of Bills of Other Institutions </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToCashierDrawerEntry()" [disabled]="submitting()">Cashier Drawer History </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToDailyBillTypeCounts()" [disabled]="submitting()">Daily Bill Type Counts </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToOpdBillList()" [disabled]="submitting()">OPD Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdSummaryByItem()" [disabled]="submitting()">OPD Summary by Item </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToChannellingPaymentBillList()" [disabled]="submitting()">Channel Professional Payments By Payments </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToChannellingPaymentBillFeeList()" [disabled]="submitting()">Channel Professional Payments By Payment Items </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdPaymentBillList()" [disabled]="submitting()">OPD Professional Payment by Payment </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToOpdPaymentBillFeeList()" [disabled]="submitting()">OPD Professional Payments By Payment Items </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToProfessionalPaymentBillList()" [disabled]="submitting()">Professional Payments by Payment </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToStaffCreditBillList()" [disabled]="submitting()">Staff Credit Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToGeneralCreditBillList()" [disabled]="submitting()">Genaral Credit Bill List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToSmsList()" [disabled]="submitting()">SMS List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToFailedSmsList()" [disabled]="submitting()">SMS Failed List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToSendSms()" [disabled]="submitting()">Sent SMS </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="ui-button-info" (click)="navigateToEmailList()" [disabled]="submitting()">Email List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="ui-button-danger" (click)="navigateToFailedEmailList()" [disabled]="submitting()">Failed Emails</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="ui-button-success" (click)="navigateToSendEmail()" [disabled]="submitting()">Send Email</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAuditEventList()" [disabled]="submitting()">Audit Event List </button>
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
              <div class="col-md-10"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/all-bills">all-bills</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:782: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappAnalyticsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly analysisControllerApi: AnalysisControllerApi,
    private readonly auditEventControllerApi: AuditEventControllerApi,
    private readonly billSearchApi: BillSearchApi,
    private readonly drawerEntryControllerApi: DrawerEntryControllerApi,
    private readonly emailControllerApi: EmailControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/analytics/index.xhtml@55637)
  // TODO(nav): outcome "report_list_lab_tests" unresolved: target_view_not_captured (source: src/main/webapp/analytics/index.xhtml@55761)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/analytics/index.xhtml@55905)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/analytics/index.xhtml@56038)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-analytics-index-xhtml');
  }

  protected navigateToIncomeBillCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToIncomeBillCountReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/income-bill-counts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIncomeBillCountReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListShiftEndSummaries(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToListShiftEndSummaries().subscribe({
      next: () => {
        void this.router.navigateByUrl('/initial-fund-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListShiftEndSummaries', error);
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
    this.searchControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDayEndReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToDayEndReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/day-end-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDayEndReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillTypeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillTypeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-types');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillTypeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-analytics-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillCountList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillCountList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-count-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillCountList', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAllFiltersExceptDateRange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.resetAllFiltersExceptDateRange().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetAllFiltersExceptDateRange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/analytics-bill-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillPaymentList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToBillPaymentList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/analytics-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillPaymentList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmaceuticalBillItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPharmaceuticalBillItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmaceutical-bill-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmaceuticalBillItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientInvestigationList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPatientInvestigationList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/analytics-patient-investigations');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientInvestigationList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancellationBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToCancellationBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cancellation-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancellationBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToReturnBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/return-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReturnBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadBillsAndBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.navigateToDownloadBillsAndBillItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadBillsAndBillItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadBillsAndBillItems1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.navigateToDownloadBillsAndBillItems1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-bills-and-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadBillsAndBillItems1', error);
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
    this.financialTransactionControllerApi.navigateToDayEndSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/analytics-day-end-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDayEndSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUserFinancialTransactionSummaryByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToUserFinancialTransactionSummaryByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-financial-transaction-summary-by-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUserFinancialTransactionSummaryByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllFinancialTransactionSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToAllFinancialTransactionSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-financial-transaction-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllFinancialTransactionSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllFinancialTransactionSummaryCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToAllFinancialTransactionSummaryCashier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-financial-transaction-summary-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllFinancialTransactionSummaryCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinancialTransactionSummaryPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToFinancialTransactionSummaryPaymentMethod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-transaction-summary-payment-method');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionSummaryPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinancialTransactionSummaryByUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToFinancialTransactionSummaryByUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-transaction-summary-users');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionSummaryByUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinancialTransactionSummaryByUserPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToFinancialTransactionSummaryByUserPayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-transaction-summary-users-payment-method');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionSummaryByUserPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinancialTransactionSummaryByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToFinancialTransactionSummaryByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/financial-transaction-summary-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionSummaryByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListOtherInstitutionBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListOtherInstitutionBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/other-institution-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListOtherInstitutionBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCashierDrawerEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.drawerEntryControllerApi.navigateToCashierDrawerEntry().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-drawer-entry-history');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierDrawerEntry', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDailyBillTypeCounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.analysisControllerApi.navigateToDailyBillTypeCounts().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-bill-type-counts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyBillTypeCounts', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToOpdBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdSummaryByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToOpdSummaryByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-summary-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdSummaryByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannellingPaymentBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToChannellingPaymentBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channelling-payment-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannellingPaymentBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannellingPaymentBillFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToChannellingPaymentBillFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channelling-payment-fee-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannellingPaymentBillFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPaymentBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToOpdPaymentBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-payment-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPaymentBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPaymentBillFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToOpdPaymentBillFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-payment-fee-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPaymentBillFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProfessionalPaymentBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToProfessionalPaymentBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/professional-payment-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProfessionalPaymentBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffCreditBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToStaffCreditBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-credit-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffCreditBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGeneralCreditBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToGeneralCreditBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/general-credit-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGeneralCreditBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSmsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.smsControllerApi.navigateToSmsList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sms-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSmsList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFailedSmsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToFailedSmsList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sms-faild');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFailedSmsList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSendSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToSendSms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sms-send');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSendSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmailList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emailControllerApi.navigateToEmailList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/email-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmailList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFailedEmailList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emailControllerApi.navigateToFailedEmailList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/email-failed-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFailedEmailList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSendEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emailControllerApi.navigateToSendEmail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/email-send');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSendEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAuditEventList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.auditEventControllerApi.navigateToAuditEventList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/audit-event-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAuditEventList', error);
        this.submitting.set(false);
      },
    });
  }
}
