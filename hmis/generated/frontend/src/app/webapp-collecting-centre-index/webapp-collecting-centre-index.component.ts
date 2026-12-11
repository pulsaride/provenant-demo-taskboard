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
import { AgentAndCcPaymentControllerApi } from '../api/agent-and-cc-payment-controller.api';
import { CollectingCentrePaymentControllerApi } from '../api/collecting-centre-payment-controller.api';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-webapp-collecting-centre-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Collecting Centre Management</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCcDeposit()" [disabled]="submitting()">Accept Collecting Centre Deposits</button>
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Accept Collecting Centre Deposits</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Collecting Centre Deposits</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Update Collecting Centre Credit Limit</button>
                <button type="button" (click)="navigateToPayToCollectingCentre()" [disabled]="submitting()">Pay Collecting Centres</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Collecting Centre Bill Search</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToCCPayment()" [disabled]="submitting()">CC Payment </button>
                <button type="button" (click)="navigateToSearchCCPaymentBills()" [disabled]="submitting()">Search CC Payments </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Credit Note</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Credit Note Search</button>
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Debit Note</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Debit Note Search</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </div>
              <div class="col-md-10"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/cc-referece-book">cc-referece-book</button>
      <button type="button" routerLink="/cc-update-credit-limit">cc-update-credit-limit</button>
      <button type="button" routerLink="/collecting-center-credit-note-bill">collecting-center-credit-note-bill</button>
      <button type="button" routerLink="/collecting-center-credit-note-bill-search-own">collecting-center-credit-note-bill-search-own</button>
      <button type="button" routerLink="/collecting-center-debit-note-bill">collecting-center-debit-note-bill</button>
      <button type="button" routerLink="/collecting-center-note-bill-search-own">collecting-center-note-bill-search-own</button>
      <button type="button" routerLink="/collecting-centre-bill-search-own">collecting-centre-bill-search-own</button>
      <button type="button" routerLink="/collecting-centre-cc-statement">collecting-centre-cc-statement</button>
      <button type="button" routerLink="/collecting-centre-report-agent-history">collecting-centre-report-agent-history</button>
      <button type="button" routerLink="/report-collecting-center-balance">report-collecting-center-balance</button>
      <button type="button" routerLink="/report-collecting-center-payment-bill">report-collecting-center-payment-bill</button>
      <button type="button" routerLink="/report-collecting-center-referece-book">report-collecting-center-referece-book</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:749: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappCollectingCentreIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly agentAndCcPaymentControllerApi: AgentAndCcPaymentControllerApi,
    private readonly collectingCentrePaymentControllerApi: CollectingCentrePaymentControllerApi,
    private readonly institutionControllerApi: InstitutionControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-index-xhtml');
  }

  protected navigateToCcDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.agentAndCcPaymentControllerApi.navigateToCcDeposit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-deposit-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCcDeposit', error);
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
    // TODO(nav): every outcome of this action leads to /pay-collecting-centre; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/collecting_centre/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCCPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentrePaymentControllerApi.navigateToCCPayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sent-payment-to-collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCCPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchCCPaymentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentrePaymentControllerApi.navigateToSearchCCPaymentBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-repayment-bill-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchCCPaymentBills', error);
        this.submitting.set(false);
      },
    });
  }
}
