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
  selector: 'app-report-lab-report-cashier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="recreteModal()" data-legacy-body>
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
        <table>
          <tbody>
            <tr>
              <td>
                <!-- TODO(ui_text): layout_attributes_unsupported:facet -->
                <button type="submit" class="linkButton" [disabled]="submitting()">Cashier Detailed Report</button>
                <button type="submit" class="linkButton" [disabled]="submitting()">Cashier Summary</button>
                <button type="submit" class="linkButton" [disabled]="submitting()">All Cashier Summary Detail </button>
                <button type="submit" class="linkButton" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </td>
              <td><!-- TODO(ui_text): layout_attributes_unsupported:facet --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></td>
              <td><!-- TODO(ui_text): layout_attributes_unsupported:facet --><!-- TODO(ui_text): command_text_not_carried --></td>
            </tr>
          </tbody>
        </table>
      }
      <button type="button" routerLink="/opd-search-user-bills">opd-search-user-bills</button>
      <button type="button" routerLink="/report-cashier-report-income-without-credit-by-institution">report-cashier-report-income-without-credit-by-institution</button>
      <button type="button" routerLink="/report-lab-hand-over-by-date-summery">report-lab-hand-over-by-date-summery</button>
    </form>
  `,
})
export class ReportLabReportCashierComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome "report_cashier_detailed_by_user.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@912)
  // TODO(nav): outcome "report_cashier_summery_by_user" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@1121)
  // TODO(nav): outcome "report_cashier_summery_all.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@1316)
  // TODO(nav): outcome "report_cashier_summery_all_total_only.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@1535)
  // TODO(nav): outcome "/lab/report_investigation_summery_by_feetype" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@1933)
  // TODO(nav): outcome "/lab/report_investigation_summery_by_regent_fee" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@2110)
  // TODO(nav): outcome "report_cashier_detailed_user_by_billType" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_cashier.xhtml@3294)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-report-cashier-xhtml');
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for recreteModal — see eir::uir's module docs
    console.warn("recreteModal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
