import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  selector: 'app-credit-company-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-7">
            <div class="row">
              <div class="col-8">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Details</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Company Name:</label></td>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div class="col-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Details</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Bill No :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.deptId }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Payment Type : </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.paymentMethod }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Net Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.netTotal }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div class="row mt-3">
              <div class="col-12">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Details</span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to creditCompanyBillSearch.billItems not emitted: table_attributes_unsupported (column:headerText) -->
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-5">
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <div class="d-flex justify-content-between"><label class="mt-2">Bill Priview</label><!-- TODO(ui_text): command_text_not_carried --></div>
                </span>
              </div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <div><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-company-bill-cancel">credit-company-bill-cancel</button>
    </form>
  `,
})
export class CreditCompanyBillReprintComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; netTotal: number } = { deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/credit/credit_company_bill_reprint.xhtml@6971)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-credit-company-bill-reprint-xhtml');
  }
}
