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
import { ReportsStockSiteView, ReportsStockZeroStockReportDepartmentView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-by-zero-item-print',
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
        <div class="ui-panel w-100">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                Zero Stock Item Report - Print View
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="paper">
              <div class="header">
                <div class="d-flex justify-content-center" style="font-weight: 700; font-size: 22px; margin-bottom: 5px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center" style="font-weight: 400; font-size: 20px; margin-bottom: 5px;"> Zero Stock Item Report </div>
                <div class="d-flex justify-content-center" style="font-weight: 600; font-size: 15px; margin-bottom: 5px;">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <span>{{ displayValues.name }}</span>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                </div>
                <div class="d-flex justify-content-center" style="font-weight: 600; font-size: 15px; margin-bottom: 5px;">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <span>{{ displayValues.name }}</span>
                </div>
                <div class="d-flex justify-content-center" style="font-size: 12px; margin-bottom: 5px;"><!-- TODO(ui_text): output_label_text_not_carried --></div>
              </div>
              <div>
                <table style="width: 100%; border-collapse: collapse;">
                  <thead>
                    <tr>
                      <th style="width: 15mm; text-align: center;">No</th>
                      <th style="width: 50mm;">Code</th>
                      <th>Item</th>
                    </tr>
                  </thead>
                  <tbody>
      <!-- TODO(widget): ui:repeat bound to reportsStock.pharmacyStockRows not emitted: endpoint_not_available -->
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="3" style="text-align: left; font-weight: 700;"><!-- TODO(ui_text): text_expression_not_carried --></td>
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
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-report-department-stock-by-zero-item" [queryParams]="conversation.carried()">pharmacy-report-department-stock-by-zero-item</button>
    </form>
  `,
})
export class PharmacyReportDepartmentStockByZeroItemPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; currentDate: string } = { name: '', currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { site: ReportsStockSiteView | null; zeroStockReportDepartment: ReportsStockZeroStockReportDepartmentView | null } = { site: null, zeroStockReportDepartment: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-department-stock-by-zero-item-print-xhtml');
    this.reportsStockApi.getSite().subscribe({
      next: (value) => { this.reportsStock.site = value;  },
      error: (error: unknown) => { console.error('reportsStock.site', error); },
    });
    this.reportsStockApi.getZeroStockReportDepartment().subscribe({
      next: (value) => { this.reportsStock.zeroStockReportDepartment = value;  },
      error: (error: unknown) => { console.error('reportsStock.zeroStockReportDepartment', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
