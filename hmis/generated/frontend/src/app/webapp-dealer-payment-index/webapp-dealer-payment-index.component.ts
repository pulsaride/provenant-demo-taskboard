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
import { SearchControllerApi } from '../api/search-controller.api';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-webapp-dealer-payment-index',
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
        <div class="row">
          <div class="col-md-2">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToDealerDueSearch()" [disabled]="submitting()">Bills to Settle</button>
            <button type="button" (click)="navigateToDealerDuehalfPaymentsSearch()" [disabled]="submitting()">Settle Bills By Supplier</button>
            <button type="button" (click)="navigateToDealerDoneSearch()" [disabled]="submitting()">Settled Bills</button>
            <button type="button" (click)="navigateToViewSupplierPayments()" [disabled]="submitting()">Settled Payments</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToGenerateSupplierPayments()" [disabled]="submitting()">Generate Payments</button>
            <button type="button" (click)="navigateToApproveSupplierPayments()" [disabled]="submitting()">Approve Payments</button>
            <button type="button" (click)="navigateToSettleSupplierPayments()" [disabled]="submitting()">Settle Payments</button>
            <button type="button" (click)="navigateToCompleteSupplierPayments()" [disabled]="submitting()">Complete Payments</button>
            <button type="button" (click)="navigateToDealerDoneSearch()" [disabled]="submitting()">Settled Bills</button>
            <button type="button" (click)="navigateToGenerateSupplierReturnPayments()" [disabled]="submitting()">Receive Return Payments</button>
            <button type="button" (click)="navigateToListAllGrns()" [disabled]="submitting()">List All GRNs</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToSupplierPaymentDoneSearch()" [disabled]="submitting()">Cheque Management</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToDealerDueByAge()" [disabled]="submitting()">Dealer Due By Age</button>
            <button type="button" (click)="navigateToByDealer()" [disabled]="submitting()">By Dealer</button>
            <button type="button" (click)="navigateToByBill()" [disabled]="submitting()">By Bill</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToGRNPaymentApprove()" [disabled]="submitting()">GRN Payment Approve</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToDealerDueSearchPharmacy()" [disabled]="submitting()">Dealer Due Search</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Dealer Due By Age</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment - By Dealer</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment - By Bill</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToGRNPaymentApprovePharmacy()" [disabled]="submitting()">GRN Payment Approve (Pharmacy)</button>
            <button type="button" (click)="makeListNull2()" [disabled]="submitting()">GRN Payment Approve (Pharmacy)</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToGRNPaymentDoneSearch()" [disabled]="submitting()">GRN Payment Done Search</button>
            <button type="button" (click)="makeListNull2()" [disabled]="submitting()">GRN Payment Done Search</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          </div>
          <div class="col-md-10"></div>
        </div>
      }
      <button type="button" routerLink="/bill-dealor">bill-dealor</button>
      <button type="button" routerLink="/bill-dealor-all">bill-dealor-all</button>
      <button type="button" routerLink="/dealor-due-age">dealor-due-age</button>
      <button type="button" routerLink="/index-pharmacy-due-access">index-pharmacy-due-access</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:646: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappDealerPaymentIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-dealer-payment-index-xhtml');
  }

  protected navigateToDealerDueSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerDueSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dealor-due');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerDueSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDealerDuehalfPaymentsSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerDuehalfPaymentsSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-dealor-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerDuehalfPaymentsSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDealerDoneSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerDoneSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/settled-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerDoneSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewSupplierPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToViewSupplierPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewSupplierPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGenerateSupplierPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToGenerateSupplierPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bills-to-generate-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGenerateSupplierPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToApproveSupplierPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToApproveSupplierPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bills-to-approve-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToApproveSupplierPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettleSupplierPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToSettleSupplierPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bills-to-settle-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettleSupplierPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCompleteSupplierPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToCompleteSupplierPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bills-to-complete-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCompleteSupplierPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGenerateSupplierReturnPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToGenerateSupplierReturnPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-grn-returns-to-generate-supplier-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGenerateSupplierReturnPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllGrns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToListAllGrns().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-all-grns');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllGrns', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSupplierPaymentDoneSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToSupplierPaymentDoneSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/search-dealor-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSupplierPaymentDoneSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDealerDueByAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerDueByAge().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dealor-due-age');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerDueByAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToByDealer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToByDealer().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-dealor-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToByDealer', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-dealor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGRNPaymentApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/dealerPayment/search_dealor_payment_pre?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/index.xhtml)
    this.supplierPaymentControllerApi.navigateToGRNPaymentApprove().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGRNPaymentApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDealerDueSearchPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerDueSearchPharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dealor-due-pharmacy');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerDueSearchPharmacy', error);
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: supplierPaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToGRNPaymentApprovePharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToGRNPaymentApprovePharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/search-dealor-payment-pharmacy');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGRNPaymentApprovePharmacy', error);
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

  protected navigateToGRNPaymentDoneSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToGRNPaymentDoneSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dealor-payment-done-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGRNPaymentDoneSearch', error);
        this.submitting.set(false);
      },
    });
  }
}
