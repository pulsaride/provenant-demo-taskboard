import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-credit-company-pay-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Credit Company Management</span></div>
          <div class="ui-panel-content">
            <div class="row g-3">
              <div class="col-md-3">
                <div class="px-2">
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" class="w-100 ui-button-success" (click)="prepareNewBill()" [disabled]="submitting()">Credit Company Payment Voucher</button>
                  <button type="button" class="w-100 ui-button-info ui-button-outlined" (click)="createCreditCompanyPaymentToApproveTable()" [disabled]="submitting()">Credit Company Payment Voucher Search</button>
                  <button type="button" class="w-100 ui-button-success ui-button-outlined" (click)="prepareNewBill()" [disabled]="submitting()">Credit Company Payment by Voucher</button>
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="button" class="w-100 ui-button-info ui-button-outlined" (click)="makeNull()" [disabled]="submitting()">OPD Due Search </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <button type="button" class="w-100 ui-button-success" (click)="makeNull()" [disabled]="submitting()">Outpatient Credit Collection </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <label class="text-muted small text-center mt-1">— CC Reports —</label>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <button type="button" class="w-100 ui-button-success" (click)="navigateToCreditCompanyBillInward()" [disabled]="submitting()">Inward Payment by BHT</button>
                  <button type="button" class="w-100 ui-button-success" (click)="navigateToCreditCompanyBillPaymentInward()" [disabled]="submitting()">Inward Payment by Company</button>
                  <label class="text-muted small text-center mt-2">— Patient Reports —</label>
                  <button type="button" class="w-100 ui-button-info ui-button-outlined" (click)="makeNull()" [disabled]="submitting()">Inward Patient Due Search</button>
                  <button type="button" class="w-100 ui-button-info ui-button-outlined" (click)="makeNull()" [disabled]="submitting()">Inward Patient Due Age</button>
                  <button type="button" class="w-100 ui-button-warning" (click)="navigateToInwardPatientCopayment()" [disabled]="submitting()">Inward Patient Co-payment</button>
                  <label class="text-muted small text-center mt-2">— Management —</label>
                  <button type="button" class="w-100 ui-button-help ui-button-outlined" (click)="makeNull()" [disabled]="submitting()">Inward Outstanding Summary</button>
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <button type="button" class="w-100 ui-button-info ui-button-outlined" (click)="makeListNull()" [disabled]="submitting()">Payment Done Search</button>
                </div>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/company-opd-credit-settle-bills">company-opd-credit-settle-bills</button>
      <button type="button" routerLink="/credit-company-bill-opd-combined">credit-company-bill-opd-combined</button>
      <button type="button" routerLink="/credit-company-bill-search">credit-company-bill-search</button>
      <button type="button" routerLink="/credit-company-opd-due">credit-company-opd-due</button>
      <button type="button" routerLink="/credit-company-opd-due-age">credit-company-opd-due-age</button>
      <button type="button" routerLink="/credit-compnay-bill-opd-all-by-voucher">credit-compnay-bill-opd-all-by-voucher</button>
      <button type="button" routerLink="/credit-compnay-bill-opd-all-voucher">credit-compnay-bill-opd-all-voucher</button>
      <button type="button" routerLink="/credit-compnay-bill-opd-all-voucher-approve">credit-compnay-bill-opd-all-voucher-approve</button>
      <button type="button" routerLink="/credit-inward-due-age-credit-company">credit-inward-due-age-credit-company</button>
      <button type="button" routerLink="/credit-inward-due-search-credit-company">credit-inward-due-search-credit-company</button>
      <button type="button" routerLink="/credit-reports">credit-reports</button>
      <button type="button" routerLink="/inward-outstanding-summary">inward-outstanding-summary</button>
      <button type="button" routerLink="/inward-patient-copay-due-age">inward-patient-copay-due-age</button>
      <button type="button" routerLink="/inward-patient-copay-due-search">inward-patient-copay-due-search</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:884: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCompanyPayIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-payments-credit-company-pay-index-xhtml');
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCreditCompanyPaymentToApproveTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: searchController.createCreditCompanyPaymentToApproveTable
    // business logic not yet extracted for createCreditCompanyPaymentToApproveTable — see eir::uir's module docs
    console.warn("createCreditCompanyPaymentToApproveTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected navigateToCreditCompanyBillInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    // TODO(nav): outcome "/credit/credit_compnay_bill_inward?faces-redirect=true" -> /credit-compnay-bill-inward; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    this.cashRecieveBillControllerApi.navigateToCreditCompanyBillInward().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompanyBillInward', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompanyBillPaymentInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    // TODO(nav): outcome "/credit/credit_compnay_bill_payment_inward?faces-redirect=true" -> /credit-compnay-bill-payment-inward; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    this.cashRecieveBillControllerApi.navigateToCreditCompanyBillPaymentInward().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompanyBillPaymentInward', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardPatientCopayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    // TODO(nav): outcome "/credit/inward_patient_copay_payment?faces-redirect=true" -> /inward-patient-copay-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/credit_company_pay_index.xhtml)
    this.inwardPaymentControllerApi.navigateToInwardPatientCopayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardPatientCopayment', error);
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
}
