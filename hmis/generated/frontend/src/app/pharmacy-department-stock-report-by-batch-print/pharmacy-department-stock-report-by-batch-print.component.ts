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
import { ReportsStockApi } from '../api/reports-stock.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-pharmacy-department-stock-report-by-batch-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> Department Stock Report by Batch </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;"><!-- TODO(ui_text): output_label_text_not_carried --></div>
          </div>
          <div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="width: 25mm; text-align: center;">Item</th>
                  <th style="width: 25mm; text-align: center;">Code</th>
                  <th style="width: 25mm; text-align: center;">Stock Quantity</th>
                  <th style="width: 25mm;text-align: center;">Expiry</th>
                  <th style="text-align: right;">Purchase Rate</th>
                  <th style="text-align: right;">Purchase Value</th>
                  <th style="text-align: right;">Retail Sale Rate</th>
                  <th style="text-align: right;">Retail Sale Value</th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to reportsStock.stocks not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="5" style="text-align: left; font-weight: 700;"> Total </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.stockPurchaseValue }}</span>
                  </td>
                  <td></td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.stockSaleValue }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div class="d-flex justify-content-between" style="font-weight:400; font-size: 10px; margin-top: 3mm;">
            <span> Printed By: <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available --> </span>
            <span>
              Printed At:
              <span>{{ displayValues.currentDate }}</span>
            </span>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-department-stock-report-by-batch" [queryParams]="conversation.carried()">pharmacy-department-stock-report-by-batch</button>
    </form>
  `,
})
export class PharmacyDepartmentStockReportByBatchPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { stockPurchaseValue: number; stockSaleValue: number; currentDate: string } = { stockPurchaseValue: 0, stockSaleValue: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { stockPurchaseValue: number | null; stockSaleValue: number | null } = { stockPurchaseValue: null, stockSaleValue: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-department-stock-report-by-batch-print-xhtml');
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
