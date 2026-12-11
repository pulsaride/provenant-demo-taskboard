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
import { ConversationContext } from '../api/conversation';
import { DrawerAdjustmentControllerApi } from '../api/drawer-adjustment-controller.api';
import { DrawerEntryControllerApi } from '../api/drawer-entry-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { NonCashSettlementApprovalControllerApi } from '../api/non-cash-settlement-approval-controller.api';
import { PaymentSettlementControllerApi } from '../api/payment-settlement-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerNavigateToListSingleUserBillsRequest } from '../api/models';

@Component({
  selector: 'app-webapp-cashier-index',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="row">
          <div class="col-2">
            <button type="button" (click)="navigateToCreateNewInitialFundBill()" [disabled]="submitting()">Start Shift </button>
            <button type="button" (click)="navigateToCreateShiftEndSummaryBillForHandover()" [disabled]="submitting()">End Shift </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToHandoverCreateBillForCurrentShift()" [disabled]="submitting()">Handover Current Shift</button>
            <button type="button" (click)="navigateToMyShifts()" [disabled]="submitting()">My Shifts </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToRecordShiftEndCash()" [disabled]="submitting()">Record Shift End Cash in Hand</button>
            <button type="button" (click)="navigateToRecordShiftShortage()" [disabled]="submitting()">Record Shift Shortage </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToRecordShiftExcess()" [disabled]="submitting()">Record Shift Excess</button>
            <button type="button" (click)="navigateToCashierShiftBillSearch()" [disabled]="submitting()">Shift Shortage Bill Search </button>
            <button type="button" (click)="navigateToMyDrawer()" [disabled]="submitting()">My Drawer </button>
            <button type="button" (click)="navigateToMyDrawerEntry()" [disabled]="submitting()">My Drawer History </button>
            <button type="button" (click)="navigateToFundDepositBill()" [disabled]="submitting()">Deposit to Safe/Bank </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToSettleNonCash()" [disabled]="submitting()">Settle Non-Cash Payments</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToApprovals()" [disabled]="submitting()">navigateToApprovals</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <button type="button" (click)="navigateToCreateNewFundWithdrawalBill()" [disabled]="submitting()">Withdrawals </button>
            <button type="button" (click)="navigateToFundDepositBill()" [disabled]="submitting()">Realize Cheques </button>
            <button type="button" (click)="navigateToRequestAdjustment()" [disabled]="submitting()">Request Drawer Adjustment </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFundTransferBill()" [disabled]="submitting()">Float Transfer</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToReceiveFundTransferBillsForMe()" [disabled]="submitting()">Float Transfers to Receive</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToMyFundTransferBillsOut()" [disabled]="submitting()">My Float Outs</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFundTransferRequestBill()" [disabled]="submitting()">Request Float Transfer</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToFundTransferRequestsForMe()" [disabled]="submitting()">Float Requests For Me</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToMyFundTransferRequests()" [disabled]="submitting()">My Float Requests</button>
            <button type="button" (click)="navigateToTransferPaymentMethod()" [disabled]="submitting()">Transfer Bill Payment Method </button>
            <button type="button" (click)="navigateToConvertIouToCash()" [disabled]="submitting()">Convert IOU to Cash </button>
            <button type="button" (click)="navigateToMyIouConversions()" [disabled]="submitting()">My IOU Conversions </button>
            <button type="button" (click)="navigateToReceiveHandoverBillsForMe()" [disabled]="submitting()">Shift Handovers to Accept </button>
            <button type="button" (click)="navigateToMyHandovers()" [disabled]="submitting()">My Handovers </button>
            <button type="button" (click)="navigateToPaymentRecording()" [disabled]="submitting()">Payment Recording </button>
            <button type="button" (click)="navigateToNewIncomeBill()" [disabled]="submitting()">Add Supplementary Income </button>
            <button type="button" (click)="navigateToNewExpenseBill()" [disabled]="submitting()">Add Expenses </button>
            <button type="button" (click)="navigateToTraceIncomeExpenseBills()" [disabled]="submitting()">Trace Income &amp; Expense </button>
            <button type="button" (click)="navigateToListCashBookEntrySiteSummary()" [disabled]="submitting()">Site Cashbook Daily Summary </button>
            <button type="button" (click)="navigateToListCashBookEntryDepartmentSummary()" [disabled]="submitting()">Department Cashbook Daily Summary </button>
            <button type="button" (click)="navigateToListCashBookEntryInstitutionSummary()" [disabled]="submitting()">Institution Cashbook Daily Summary </button>
            <button type="button" (click)="navigateToListCashBookEntry()" [disabled]="submitting()">Cash Book Entries </button>
            <button type="button" (click)="navigateToMyCashierSummary()" [disabled]="submitting()">My Shift Summary </button>
            <button type="button" (click)="navigateToMyCashierSummary()" [disabled]="submitting()">My Shift Details </button>
            <button type="button" (click)="navigateToMyDepartmentAllCashierSummary()" [disabled]="submitting()">My Department All Cashier Summary </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="reset9BData()" [disabled]="submitting()">reset9BData</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <button type="button" (click)="navigateToMyServiceDepartmentRevenueReportByPeriod()" [disabled]="submitting()">My Service Department Revenue Report </button>
            <button type="button" (click)="navigateToMyProfessionalPayments()" [disabled]="submitting()">My Professional Payments </button>
            <button type="button" (click)="navigateToCashierSummary()" [disabled]="submitting()">Cashier Summary </button>
            <button type="button" (click)="navigateToCashierSummaryBreakdown()" [disabled]="submitting()">Cashier Summary Breakdown </button>
            <button type="button" (click)="navigateToListSingleUserBills()" [disabled]="submitting()">Cashier Bill List </button>
            <button type="button" (click)="navigateToMyFundTransferReport()" [disabled]="submitting()">My Float Transfer Report </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToHandoverCreateBill()" [disabled]="submitting()">Handover (OLD)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToHandoverCreateBill()" [disabled]="submitting()">Handover Shift (OLD)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToHandoverCreateBillForSelectedPeriod()" [disabled]="submitting()">Handover By Period</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
            <button type="button" (click)="navigateToAdminAdjustment()" [disabled]="submitting()">Adjust Drawer Balance</button>
          </div>
          <div class="col-10 b-1"></div>
        </div>
      }
      <button type="button" routerLink="/daily-summary-by-department" [queryParams]="conversation.carried()">daily-summary-by-department</button>
      <!-- TODO(p:ajax event= process=accordion) bound to offset:1355: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappCashierIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly drawerAdjustmentControllerApi: DrawerAdjustmentControllerApi,
    private readonly drawerEntryControllerApi: DrawerEntryControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly iouBillControllerApi: IouBillControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
    private readonly nonCashSettlementApprovalControllerApi: NonCashSettlementApprovalControllerApi,
    private readonly paymentSettlementControllerApi: PaymentSettlementControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-cashier-index-xhtml');
  }

  protected navigateToCreateNewInitialFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCreateNewInitialFundBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/initial-fund-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateNewInitialFundBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateShiftEndSummaryBillForHandover(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/shift_end_for_handover?faces-redirect=true" -> /shift-end-for-handover; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToCreateShiftEndSummaryBillForHandover().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateShiftEndSummaryBillForHandover', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverCreateBillForCurrentShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/handover_start_all?faces-redirect=true" -> /handover-start-all; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToHandoverCreateBillForCurrentShift().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverCreateBillForCurrentShift', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyShifts().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-shifts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyShifts', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRecordShiftEndCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/shift_end_cash_in_hand?faces-redirect=true" -> /shift-end-cash-in-hand; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToRecordShiftEndCash().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRecordShiftEndCash', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRecordShiftShortage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToRecordShiftShortage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/record-shift-shortage');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRecordShiftShortage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRecordShiftExcess(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToRecordShiftExcess().subscribe({
      next: () => {
        void this.router.navigateByUrl('/record-shift-excess');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRecordShiftExcess', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCashierShiftBillSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCashierShiftBillSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-shift-bill-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierShiftBillSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyDrawer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyDrawer().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-drawer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyDrawer', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyDrawerEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.drawerEntryControllerApi.navigateToMyDrawerEntry().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-drawer-entry-history');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyDrawerEntry', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFundDepositBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFundDepositBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/deposit-funds');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFundDepositBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettleNonCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentSettlementControllerApi.navigateToSettleNonCash().subscribe({
      next: () => {
        void this.router.navigateByUrl('/settle-non-cash');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettleNonCash', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToApprovals(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nonCashSettlementApprovalControllerApi.navigateToApprovals().subscribe({
      next: () => {
        void this.router.navigateByUrl('/non-cash-settlement-approvals');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToApprovals', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateNewFundWithdrawalBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCreateNewFundWithdrawalBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-withdrawal-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateNewFundWithdrawalBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRequestAdjustment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/index.xhtml)
    this.drawerAdjustmentControllerApi.navigateToRequestAdjustment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRequestAdjustment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFundTransferBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/fund_transfer_bill?faces-redirect=true" -> /fund-transfer-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToFundTransferBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFundTransferBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReceiveFundTransferBillsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToReceiveFundTransferBillsForMe
    // business logic not yet extracted for navigateToReceiveFundTransferBillsForMe — see eir::uir's module docs
    console.warn("navigateToReceiveFundTransferBillsForMe: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /fund-transfer-bills-for-me-to-receive; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToMyFundTransferBillsOut(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyFundTransferBillsOut().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-bills-my-float-outs');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyFundTransferBillsOut', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFundTransferRequestBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFundTransferRequestBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-request-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFundTransferRequestBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFundTransferRequestsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFundTransferRequestsForMe().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-request-bills-for-me');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFundTransferRequestsForMe', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyFundTransferRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyFundTransferRequests().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fund-transfer-my-requests');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyFundTransferRequests', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/transfer_payment_method?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToTransferPaymentMethod().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToConvertIouToCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: iouBillController.navigateToConvertIouToCash
    // business logic not yet extracted for navigateToConvertIouToCash — see eir::uir's module docs
    console.warn("navigateToConvertIouToCash: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/convert_iou_to_cash?faces-redirect=true" -> /convert-iou-to-cash; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToMyIouConversions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.iouBillControllerApi.navigateToMyIouConversions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-iou-conversions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyIouConversions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReceiveHandoverBillsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToReceiveHandoverBillsForMe().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-bills-for-me-to-receive');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReceiveHandoverBillsForMe', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyHandovers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyHandovers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-bills-from-me');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyHandovers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentRecording(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/payment_recording?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToPaymentRecording().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentRecording', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewIncomeBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToNewIncomeBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-income-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewIncomeBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewExpenseBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToNewExpenseBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/expense-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewExpenseBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTraceIncomeExpenseBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToTraceIncomeExpenseBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/trace-income-expenses');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTraceIncomeExpenseBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCashBookEntrySiteSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListCashBookEntrySiteSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-book-summery-site');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCashBookEntrySiteSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCashBookEntryDepartmentSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListCashBookEntryDepartmentSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-book-summery-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCashBookEntryDepartmentSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCashBookEntryInstitutionSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListCashBookEntryInstitutionSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-book-summery-institution');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCashBookEntryInstitutionSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCashBookEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListCashBookEntry().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cash-book-entry');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCashBookEntry', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyDepartmentAllCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToMyDepartmentAllCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-department-all-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyDepartmentAllCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected reset9BData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.reset9BData().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reset9BData', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyServiceDepartmentRevenueReportByPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyServiceDepartmentRevenueReportByPeriod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-service-department-revenue-report-by-period');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyServiceDepartmentRevenueReportByPeriod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToMyProfessionalPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-professional-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyProfessionalPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCashierSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-cashier-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCashierSummaryBreakdown(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCashierSummaryBreakdown().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-shift-end-summary-breakdown');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierSummaryBreakdown', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListSingleUserBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: searchController.navigateToListSingleUserBills
    // business logic not yet extracted for navigateToListSingleUserBills — see eir::uir's module docs
    console.warn("navigateToListSingleUserBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /shift-end-summary-bill-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToMyFundTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToMyFundTransferReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-float-transfer-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyFundTransferReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverCreateBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/handover_start?faces-redirect=true" -> /handover-start; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToHandoverCreateBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverCreateBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverCreateBillForSelectedPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/handover_start_for_period?faces-redirect=true" -> /handover-start-for-period; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/index.xhtml)
    this.financialTransactionControllerApi.navigateToHandoverCreateBillForSelectedPeriod().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverCreateBillForSelectedPeriod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminAdjustment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/index.xhtml)
    this.drawerAdjustmentControllerApi.navigateToAdminAdjustment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminAdjustment', error);
        this.submitting.set(false);
      },
    });
  }
}
