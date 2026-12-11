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
import { OpdPreSettleControllerApi } from '../api/opd-pre-settle-controller.api';
import { TokenControllerApi } from '../api/token-controller.api';

@Component({
  selector: 'app-webapp-token-index',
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
          <div class="col-2">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Token Manager</span></div>
              <div class="ui-panel-content">
                <div class="d-grid gap-2">
                  <button type="button" (click)="navigateToCreateNewPharmacyToken()" [disabled]="submitting()">New Pharmacy Token </button>
                  <button type="button" (click)="navigateToManagePharmacyTokens()" [disabled]="submitting()">Manage Pharmacy Tokens </button>
                  <button type="button" (click)="navigateToManagePharmacyTokensCalled()" [disabled]="submitting()">Called Pharmacy Tokens </button>
                  <button type="button" (click)="navigateToManagePharmacyTokensCalledByCounter()" [disabled]="submitting()">Called Pharmacy Tokens (CounterWise) </button>
                  <button type="button" (click)="navigateToManagePharmacyTokensCompleted()" [disabled]="submitting()">Completed Pharmacy Tokens </button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="fillSaleForCashierCalledBillsTokens()" [disabled]="submitting()">Sale for Cashier Token Display</button>
                  <button type="button" (click)="navigateToScanBills()" [disabled]="submitting()">Scan Bills </button>
                </div>
              </div>
            </div>
          </div>
          <div class="col-10"></div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-tokens-called-sale-for-cashier">pharmacy-tokens-called-sale-for-cashier</button>
    </form>
  `,
})
export class WebappTokenIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly opdPreSettleControllerApi: OpdPreSettleControllerApi,
    private readonly tokenControllerApi: TokenControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-token-index-xhtml');
  }

  protected navigateToCreateNewPharmacyToken(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.navigateToCreateNewPharmacyToken().subscribe({
      next: () => {
        void this.router.navigateByUrl('/token-pharmacy-token');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateNewPharmacyToken', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePharmacyTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: tokenController.navigateToManagePharmacyTokens
    // business logic not yet extracted for navigateToManagePharmacyTokens — see eir::uir's module docs
    console.warn("navigateToManagePharmacyTokens: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-tokens; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/token/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManagePharmacyTokensCalled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.navigateToManagePharmacyTokensCalled().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-tokens-called');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePharmacyTokensCalled', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePharmacyTokensCalledByCounter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.navigateToManagePharmacyTokensCalledByCounter().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-tokens-called-counter-wise');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePharmacyTokensCalledByCounter', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePharmacyTokensCompleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.navigateToManagePharmacyTokensCompleted().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-tokens-completed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePharmacyTokensCompleted', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillSaleForCashierCalledBillsTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.fillSaleForCashierCalledBillsTokens().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSaleForCashierCalledBillsTokens', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToScanBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreSettleControllerApi.navigateToScanBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/scan-bill-by-barcode-scanner');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToScanBills', error);
        this.submitting.set(false);
      },
    });
  }
}
