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
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { InwardRefundControllerApi } from '../api/inward-refund-controller.api';
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';
import { IouTrackControllerApi } from '../api/iou-track-controller.api';
import { MiscellaneousStaffFeeControllerApi } from '../api/miscellaneous-staff-fee-controller.api';
import { PaymentControllerApi } from '../api/payment-controller.api';
import { PettyCashBillControllerApi } from '../api/petty-cash-bill-controller.api';
import { PostFinalBillInwardPaymentControllerApi } from '../api/post-final-bill-inward-payment-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { StaffPaymentBillControllerApi } from '../api/staff-payment-bill-controller.api';

@Component({
  selector: 'app-pay-index',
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
        <div class="row g-3">
          <div class="col-md-2">
            <div class="">
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToViewOpdPayProfessionalPayments()" [disabled]="submitting()">Initiate Professional Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMiscellaneousFeeReport()" [disabled]="submitting()">Miscellaneous Fee Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMiscellaneousBillReport()" [disabled]="submitting()">Miscellaneous Bill Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToViewOpdProfessionalPaymentsDue()" [disabled]="submitting()">Search Outstanding Professional Payments</button>
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Outstanding Professional Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToViewOpdProfessionalPaymentsDoneByUser()" [disabled]="submitting()">List Completed Professional Payments</button>
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">List Completed Professional Payments</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToViewInwardPayProfessionalPayments()" [disabled]="submitting()">Initiate Professional Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Outstanding Professional Payments</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">List Completed Professional Payments</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makenull()" [disabled]="submitting()">Pay Doctor</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Done Search</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInwardDepositPayment()" [disabled]="submitting()">Payment</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Payment Search</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Deposit Search</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToInwardDepositRefund()" [disabled]="submitting()">Refund</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Refund Search</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPostFinalPayment()" [disabled]="submitting()">Payment</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToPostFinalPaymentRefund()" [disabled]="submitting()">Refund</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <button type="button" class="w-100 ui-button-success" (click)="navigateToPayCheques()" [disabled]="submitting()">Pay Cheques </button>
              <button type="button" class="w-100 ui-button-info" (click)="navigateToMarkChequesAsCleared()" [disabled]="submitting()">Mark Cheques as Cleared </button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Petty Cash Payment </button>
              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Petty Cash Search </button>
              <button type="button" (click)="navigateToPettyCashBillApprove()" [disabled]="submitting()">Petty Cash Bill Approve</button>
              <button type="button" (click)="navigateToPettyCashCancelBillApprove()" [disabled]="submitting()">Petty Cash Cancel Bill Approve</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <button type="button" class="w-100 ui-button-success" (click)="navigateToCreateIou()" [disabled]="submitting()">Create IOU </button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToTrackIous()" [disabled]="submitting()">Track IOUs</button>
              <button type="button" class="w-100 ui-button-success ui-button-outlined" (click)="navigateToSettleIous()" [disabled]="submitting()">Settle IOUs </button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMiscellaneousFeeReport()" [disabled]="submitting()">Miscellaneous Fee Report</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToMiscellaneousBillReport()" [disabled]="submitting()">Miscellaneous Bill Report</button>
            </div>
          </div>
          <div class="col-md-10"></div>
        </div>
      }
      <a routerLink="/miscellaneous-staff-fee">miscellaneous-staff-fee</a>
      <button type="button" routerLink="/channel-payment-bill-search">channel-payment-bill-search</button>
      <button type="button" routerLink="/channel-payment-staff-bill">channel-payment-staff-bill</button>
      <button type="button" routerLink="/inward-bill-staff-payment">inward-bill-staff-payment</button>
      <button type="button" routerLink="/inward-bill-surgery-payment">inward-bill-surgery-payment</button>
      <button type="button" routerLink="/inward-search-deposit">inward-search-deposit</button>
      <button type="button" routerLink="/inward-search-payment">inward-search-payment</button>
      <button type="button" routerLink="/inward-search-professional-payment-done">inward-search-professional-payment-done</button>
      <button type="button" routerLink="/inward-search-professional-payment-due">inward-search-professional-payment-due</button>
      <button type="button" routerLink="/inward-search-refund">inward-search-refund</button>
      <button type="button" routerLink="/petty-cash-bill">petty-cash-bill</button>
      <button type="button" routerLink="/petty-cash-bill-search-own">petty-cash-bill-search-own</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1045: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PayIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
    private readonly inwardRefundControllerApi: InwardRefundControllerApi,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
    private readonly iouBillControllerApi: IouBillControllerApi,
    private readonly iouTrackControllerApi: IouTrackControllerApi,
    private readonly miscellaneousStaffFeeControllerApi: MiscellaneousStaffFeeControllerApi,
    private readonly paymentControllerApi: PaymentControllerApi,
    private readonly pettyCashBillControllerApi: PettyCashBillControllerApi,
    private readonly postFinalBillInwardPaymentControllerApi: PostFinalBillInwardPaymentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly staffPaymentBillControllerApi: StaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "/channel/channel_payments_due_search?faces-redirect=trueh" unresolved: unsupported_query_parameter (source: src/main/webapp/payments/pay_index.xhtml@10582)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-payments-pay-index-xhtml');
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

  protected navigateToViewInwardPayProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.navigateToViewInwardPayProfessionalPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-professional-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewInwardPayProfessionalPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected makenull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelStaffPaymentBillController.makenull
    // business logic not yet extracted for makenull — see eir::uir's module docs
    console.warn("makenull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.recreateModel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreateModel', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardDepositPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_payment?faces-redirect=true" -> /inward-bill-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    this.inwardPaymentControllerApi.navigateToInwardDepositPayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardDepositPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardDepositRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_refund?faces-redirect=true" -> /inward-bill-refund; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    this.inwardRefundControllerApi.navigateToInwardDepositRefund().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardDepositRefund', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPostFinalPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/inward/admission_profile?faces-redirect=true" -> /admission-profile; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_post_final_payment?faces-redirect=true" -> /inward-bill-post-final-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    this.postFinalBillInwardPaymentControllerApi.navigateToPostFinalPayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPostFinalPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPostFinalPaymentRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: postFinalBillInwardPaymentController.navigateToPostFinalPaymentRefund
    // business logic not yet extracted for navigateToPostFinalPaymentRefund — see eir::uir's module docs
    console.warn("navigateToPostFinalPaymentRefund: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_post_final_payment_refund?faces-redirect=true" -> /inward-bill-post-final-payment-refund; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPayCheques(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentControllerApi.navigateToPayCheques().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-cheques');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPayCheques', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMarkChequesAsCleared(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/payments/cheque/mark_cheque?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/payments/pay_index.xhtml)
    this.paymentControllerApi.navigateToMarkChequesAsCleared().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMarkChequesAsCleared', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pettyCashBillControllerApi.prepareNewBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPettyCashBillApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPettyCashBillApprove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/petty-cash-bill-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPettyCashBillApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPettyCashCancelBillApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPettyCashCancelBillApprove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/petty-cash-cancel-bill-to-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPettyCashCancelBillApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateIou(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.iouBillControllerApi.navigateToCreateIou().subscribe({
      next: () => {
        void this.router.navigateByUrl('/iou-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateIou', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTrackIous(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.iouTrackControllerApi.navigateToTrackIous().subscribe({
      next: () => {
        void this.router.navigateByUrl('/iou-track');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTrackIous', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettleIous(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/payments/pay_index.xhtml)
    // TODO(nav): outcome "/cashier/settle_iou?faces-redirect=true" -> /settle-iou; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/pay_index.xhtml)
    this.iouBillControllerApi.navigateToSettleIous().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettleIous', error);
        this.submitting.set(false);
      },
    });
  }
}
