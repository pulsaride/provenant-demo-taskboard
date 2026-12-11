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
import { BillSearchApi } from '../api/bill-search.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-webapp-agency-management-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Agency Management</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Accept Agency Deposits</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Agency Deposits</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Credit Note</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Credit Note Search</button>
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Debit Note</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Debit Note Search</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Agent Payment</button>
                <button type="button" (click)="makeListNull()" [disabled]="submitting()">Agent Payment Bill Search</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Done Search</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/agency-bill-search-own">agency-bill-search-own</button>
      <button type="button" routerLink="/agency-credit-note-bill">agency-credit-note-bill</button>
      <button type="button" routerLink="/agency-credit-note-bill-search-own">agency-credit-note-bill-search-own</button>
      <button type="button" routerLink="/agency-debit-note-bill">agency-debit-note-bill</button>
      <button type="button" routerLink="/agency-deposit-bill">agency-deposit-bill</button>
      <button type="button" routerLink="/agency-management">agency-management</button>
      <button type="button" routerLink="/agency-note-bill-search-own">agency-note-bill-search-own</button>
      <button type="button" routerLink="/agent-bill-search-own">agent-bill-search-own</button>
      <button type="button" routerLink="/channel-payment-agency-bill-search">channel-payment-agency-bill-search</button>
      <button type="button" routerLink="/channel-payment-agent-bill">channel-payment-agent-bill</button>
      <button type="button" routerLink="/pay-agency">pay-agency</button>
      <button type="button" routerLink="/webapp-agent-bill">webapp-agent-bill</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:738: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappAgencyManagementIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-agency-management-index-xhtml');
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
}
