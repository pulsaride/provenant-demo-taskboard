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
import { ReportsStockSiteView, ReportsStockStockDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-by-batch-expiary-print',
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
      <!-- TODO(widget): output bound to reportsStock.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ reportsStock.site?.name }}</span>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to reportsStock.department.name not emitted: endpoint_not_available -->
            <div class="d-flex justify-content-center gap-2" style="  font-size: 11px; margin-top:5px;">
              <span> Category : <!-- TODO(ui_text): text_expression_not_carried --></span>
              |
              <span> Dosage Form : <!-- TODO(ui_text): text_expression_not_carried --></span>
              |
              <span>
                Department Type :
                <span>{{ displayValues.selectedDepartmentTypesPrintDisplay }}</span>
              </span>
            </div>
            <div class="d-flex justify-content-center gap-2" style="font-size:11px; ">
              <span>
                From Date :
                <span>{{ displayValues.fromDate }}</span>
              </span>
              |
              <span>
                To Date :
                <span>{{ displayValues.toDate }}</span>
              </span>
            </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 12px; margin-top:5px; margin-bottom: 5px;"> Stock Report by Expiry </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700; text-align: center;"> Category </th>
                  <th style="font-weight: 700; text-align: center;"> Dosage Form </th>
                  <th style=" font-weight: 700; text-align: center;"> Item </th>
                  <th style=" font-weight: 700; text-align: center;"> Type </th>
                  <th style=" font-weight: 700; text-align: center;"> Code </th>
                  <th style=" font-weight: 700; text-align: center;"> Expiry </th>
                  <th style=" font-weight: 700; text-align: center;"> Batch No </th>
                  <th style=" font-weight: 700; text-align: center;"> Stock </th>
                  <th style=" font-weight: 700; text-align: center;"> Purchase Rate </th>
                  <th style=" font-weight: 700; text-align: center;"> Purchase Value </th>
                  <th style=" font-weight: 700; text-align: center;"> Cost Rate </th>
                  <th style=" font-weight: 700; text-align: center;"> Cost Value </th>
                  <th style=" font-weight: 700; text-align: center;"> Retail Rate </th>
                  <th style=" font-weight: 700; text-align: center;"> Retail Value </th>
                </tr>
              </thead>
              <tbody>
                @for (i of reportsStock.stockDtos; track $index) {
                  <tr>
                    <td style=" text-align: left;"> {{ i.categoryName }} </td>
                    <td style=" text-align: left;"> {{ i.dosageFormName }} </td>
                    <td style=" text-align: left;"> {{ i.itemName }} </td>
                    <td style=" text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:DepartmentType --></td>
                    <td style=" text-align: left;"> {{ i.code }} </td>
                    <td style=" text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td style=" text-align: left;"> {{ i.batchNo }} </td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style=" text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td style=" text-align: left;"> Total </td>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.stockPurchaseValue }}</span>
                  </td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.stockCostValue }}</span>
                  </td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;">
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
      <button type="button" routerLink="/pharmacy-report-department-stock-by-batch-expiary" [queryParams]="conversation.carried()">pharmacy-report-department-stock-by-batch-expiary</button>
    </form>
  `,
})
export class PharmacyReportDepartmentStockByBatchExpiaryPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { selectedDepartmentTypesPrintDisplay: string; fromDate: string; toDate: string; stockPurchaseValue: number; stockCostValue: number; stockSaleValue: number; currentDate: string } = { selectedDepartmentTypesPrintDisplay: '', fromDate: '', toDate: '', stockPurchaseValue: 0, stockCostValue: 0, stockSaleValue: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { site: ReportsStockSiteView | null; selectedDepartmentTypesPrintDisplay: string | null; fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; stockCostValue: number | null; stockSaleValue: number | null; stockDtos: ReportsStockStockDtosView[] } = { site: null, selectedDepartmentTypesPrintDisplay: null, fromDate: null, toDate: null, stockPurchaseValue: null, stockCostValue: null, stockSaleValue: null, stockDtos: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-department-stock-by-batch-expiary-print-xhtml');
    this.reportsStockApi.getSite().subscribe({
      next: (value) => { this.reportsStock.site = value;  },
      error: (error: unknown) => { console.error('reportsStock.site', error); },
    });
    this.reportsStockApi.getSelectedDepartmentTypesPrintDisplay().subscribe({
      next: (value) => { this.reportsStock.selectedDepartmentTypesPrintDisplay = value;  },
      error: (error: unknown) => { console.error('reportsStock.selectedDepartmentTypesPrintDisplay', error); },
    });
    this.reportsStockApi.getFromDate().subscribe({
      next: (value) => { this.reportsStock.fromDate = value;  },
      error: (error: unknown) => { console.error('reportsStock.fromDate', error); },
    });
    this.reportsStockApi.getToDate().subscribe({
      next: (value) => { this.reportsStock.toDate = value;  },
      error: (error: unknown) => { console.error('reportsStock.toDate', error); },
    });
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockCostValue().subscribe({
      next: (value) => { this.reportsStock.stockCostValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockCostValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.reportsStockApi.getStockDtos().subscribe({
      next: (value) => { this.reportsStock.stockDtos = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockDtos', error); },
    });
  }
}
