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

@Component({
  selector: 'app-issue-for-bht-request-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToIssueForBhtRequests()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-md-2">
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="submit" [disabled]="submitting()">Search</button>
                  </td>
                </tr>
                <tr>
                  <td></td>
                </tr>
                <tr>
                  <td><label>BHT No</label></td>
                </tr>
                <tr>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="bhtNo" type="text" formControlName="bhtNo" />
                    <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/ward-pharmacy-bht-issue">ward-pharmacy-bht-issue</button>
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-bill-reprint">ward-pharmacy-reprint-bht-issue-bill-reprint</button>
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-request">ward-pharmacy-reprint-bht-issue-request</button>
    </form>
  `,
})
export class IssueForBhtRequestListComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    bhtNo: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-issue-for-bht-request-list-xhtml');
  }

  protected navigateToIssueForBhtRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.navigateToIssueForBhtRequests
    // business logic not yet extracted for navigateToIssueForBhtRequests — see eir::uir's module docs
    console.warn("navigateToIssueForBhtRequests: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /issue-for-bht-request-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/ward/issue_for_bht_request_list.xhtml)
    this.submitting.set(false);
  }
}
