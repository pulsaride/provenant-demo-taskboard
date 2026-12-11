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
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-channel-income-bill-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;margin-bottom: 5px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> Channel Income Report </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              From Date -
              <span>{{ displayValues.fromDate }}</span>
              To Date -
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div>
            <table style="width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 7pt!important;" class="table">
              <thead>
                <tr>
                  <th style="text-align: center;" class="col-serial">Serial</th>
                  <th style="text-align: center;" class="col-datetime">Bill Date</th>
                  <th style="text-align: center;" class="col-datetime">Appointment Date</th>
                  <th style="text-align: center;" class="col-billno">Bill No</th>
                  <th style="text-align: center;" class="col-billtype">Bill Type</th>
                  <th style="text-align: center;" class="col-patient">Patient</th>
                  <th style="text-align: center;" class="col-cashier">Cashier</th>
                  <th style="text-align: center;" class="col-fee">Hospital Fee</th>
                  <th style="text-align: center;" class="col-fee">Staff Fee</th>
                  <th style="text-align: center;" class="col-total">Gross Total</th>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to searchController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="7" style="text-align: center; font-weight: 700;"> Total </td>
                  <td style="text-align: right; font-weight: 700;"><span class="totalHosValue">0.00</span></td>
                  <td style="text-align: right; font-weight: 700;"><span class="totalStaffValue">0.00</span></td>
                  <td style="text-align: right; font-weight: 700;"><span class="totalGrossValue">0.00</span></td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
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
                </tr>
              </tfoot>
            </table>
            <!-- TODO(ui_text): html_element_not_carried:script -->
          </div>
        </div>
      }
      <button type="button" routerLink="/channel-income" [queryParams]="conversation.carried()">channel-income</button>
    </form>
  `,
})
export class ChannelIncomeBillPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-income-bill-print-xhtml');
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
