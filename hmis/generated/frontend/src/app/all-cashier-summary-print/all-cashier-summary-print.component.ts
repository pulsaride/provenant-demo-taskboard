import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-all-cashier-summary-print',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.site.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.department.name not emitted: endpoint_not_available -->
            <div class="text-center" style="font-size:11px; margin-top:5px;">
              From Date :
              <span>{{ displayValues.fromDate }}</span>
              | To Date :
              <span>{{ displayValues.toDate }}</span>
            </div>
            <div class="text-center" style="font-size:11px; margin-top:5px;"> User : <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to searchController.webUser.webUserPerson.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 12px; margin-top:5px; margin-bottom: 5px;"> All Cashier Summary Report </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700; text-align: left;"> Cashier </th>
                  <th style="font-weight: 700; text-align: center;"> Institution </th>
                  <th style=" font-weight: 700; text-align: left;"> Site </th>
                  <th style=" font-weight: 700; text-align: left;"> Department </th>
                  <th style=" font-weight: 700; text-align: left;"> Date </th>
                  <th style=" font-weight: 700; text-align: center;"> Handed Over Date </th>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <th style=" font-weight: 700; text-align: left;"> Grand Total </th>
                  <th style=" font-weight: 700; text-align: left;"> Collection Total </th>
                  <th style=" font-weight: 700; text-align: left;"> Total NOT included in Collection Total </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to searchController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.cashValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to searchController.bundle.multiplePaymentMethodsValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.creditValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.staffWelfareValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.voucherValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.iouValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.agentValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.chequeValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.slipValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.ewalletValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.patientDepositValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.patientPointsValue not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to searchController.bundle.onlineSettlementValue not emitted: endpoint_not_available -->
                  <td style=" text-align: right;">
                    <span>{{ displayValues.allCashierSummaryGrandTotal }}</span>
                  </td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.allCashierSummaryCollectionTotal }}</span>
                  </td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.allCashierSummaryExcludedTotal }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/all-cashier-summary">all-cashier-summary</button>
    </form>
  `,
})
export class AllCashierSummaryPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; allCashierSummaryGrandTotal: number; allCashierSummaryCollectionTotal: number; allCashierSummaryExcludedTotal: number } = { fromDate: '', toDate: '', allCashierSummaryGrandTotal: 0, allCashierSummaryCollectionTotal: 0, allCashierSummaryExcludedTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-cashier-reports-all-cashier-summary-print-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value;  },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value;  },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }
}
