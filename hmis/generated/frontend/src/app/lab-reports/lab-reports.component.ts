import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-lab-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): layout_incomplete_row -->
        <div class="ui-panel alignTop">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Cashier</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel alignTop">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Payments</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel alignTop">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Lab</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class LabReportsComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome "lab_cashier_session_detailed_report_user.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@733)
  // TODO(nav): outcome "lab_individual_cashier_report.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@888)
  // TODO(nav): outcome "lab_cashier_report.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1024)
  // TODO(nav): outcome "lab_cashier_session_detailed_report_institution.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1153)
  // TODO(nav): outcome "lab_bill_report_by_refering_doctor.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1315)
  // TODO(nav): outcome "lab_bill_report_by_collection_centre.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1467)
  // TODO(nav): outcome "lab_staff_payment_report.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1622)
  // TODO(nav): outcome "lab_cashier_staff_payment_report.xhtml" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1757)
  // TODO(nav): outcome "lab_search_for_user_bills" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@1911)
  // TODO(nav): outcome "lab_staff_payment_report" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@2247)
  // TODO(nav): outcome "lab_cashier_staff_payment_report" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@2376)
  // TODO(nav): outcome "lab_search_for_payments" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@2524)
  // TODO(nav): outcome "lab_handover_report_without_new" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@2854)
  // TODO(nav): outcome "lab_handover_report_new" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@2986)
  // TODO(nav): outcome "lab_handover_report_institutionWise" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3124)
  // TODO(nav): outcome "lab_handover_report_without" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3277)
  // TODO(nav): outcome "lab_handover_report" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3415)
  // TODO(nav): outcome "/lab/investigation_month_end_summery" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3557)
  // TODO(nav): outcome "/lab/investigation_month_end_detail" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3710)
  // TODO(nav): outcome "/lab/bill_report_by_refering_doctor" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@3861)
  // TODO(nav): outcome "/lab/bill_report_by_collection_centre" unresolved: target_view_not_captured (source: src/main/webapp/lab/reports.xhtml@4008)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-reports-xhtml');
  }
}
