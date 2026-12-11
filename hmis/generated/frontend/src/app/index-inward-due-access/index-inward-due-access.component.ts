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
import { CreditCompanyDueControllerApi } from '../api/credit-company-due-controller.api';

@Component({
  selector: 'app-index-inward-due-access',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="makeNull()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Inward Dues And Access</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="submit" [disabled]="submitting()">Due Search</button>
                <button type="submit" [disabled]="submitting()">Due Search(Credit Company)</button>
                <button type="submit" [disabled]="submitting()">Due Age</button>
                <button type="submit" [disabled]="submitting()">Due Age Detail</button>
                <button type="submit" [disabled]="submitting()">Due Age(Credit Company)</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="submit" [disabled]="submitting()">Excess Search</button>
                <button type="submit" [disabled]="submitting()">Excess Age</button>
                <button type="submit" [disabled]="submitting()">Excess Search</button>
                <button type="submit" [disabled]="submitting()">Excess Age</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/cash-inward-access">cash-inward-access</button>
      <button type="button" routerLink="/cash-inward-access-age">cash-inward-access-age</button>
      <button type="button" routerLink="/credit-company-inward-access">credit-company-inward-access</button>
      <button type="button" routerLink="/credit-company-inward-access-age">credit-company-inward-access-age</button>
      <button type="button" routerLink="/credit-inward-due-age">credit-inward-due-age</button>
      <button type="button" routerLink="/credit-inward-due-age-credit-company">credit-inward-due-age-credit-company</button>
      <button type="button" routerLink="/credit-inward-due-age-credit-company-detail">credit-inward-due-age-credit-company-detail</button>
      <button type="button" routerLink="/credit-inward-due-search">credit-inward-due-search</button>
      <button type="button" routerLink="/credit-inward-due-search-credit-company">credit-inward-due-search-credit-company</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:729: ajax_owner_not_emitted -->
    </form>
  `,
})
export class IndexInwardDueAccessComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly creditCompanyDueControllerApi: CreditCompanyDueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-index-inward-due-access-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.creditCompanyDueControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
