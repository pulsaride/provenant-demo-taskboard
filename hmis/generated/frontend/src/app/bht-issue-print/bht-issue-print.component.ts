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
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';

@Component({
  selector: 'app-bht-issue-print',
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
      <!-- TODO(widget): output bound to pharmacyReportController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pharmacyReportController.site.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pharmacyReportController.department.name not emitted: endpoint_not_available -->
            <div class="text-center" style="font-size:11px; margin-top:5px;">
              From Date :
              <span>{{ displayValues.fromDate }}</span>
              | To Date :
              <span>{{ displayValues.toDate }}</span>
            </div>
            <div class="text-center" style="font-size:11px; margin-top:5px;">
              Department Type :
              <span>{{ displayValues.departmentTypeFilterValue }}</span>
            </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 12px; margin-top:5px; margin-bottom: 5px;"> BHT Issue Report </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700; text-align: left;"> Date </th>
                  <th style="font-weight: 700; text-align: center;"> Item Name </th>
                  <th style=" font-weight: 700; text-align: left;"> Code </th>
                  <th style=" font-weight: 700; text-align: left;"> Doc No </th>
                  <th style=" font-weight: 700; text-align: left;"> Transaction </th>
                  <th style=" font-weight: 700; text-align: left;"> Batch Code </th>
                  <th style=" font-weight: 700; text-align: center;"> QTY </th>
                  <th style=" font-weight: 700; text-align: center;"> Rate </th>
                  <th style=" font-weight: 700; text-align: center;"> Cost Rate </th>
                  <th style=" font-weight: 700; text-align: center;"> Cost Value </th>
                  <th style=" font-weight: 700; text-align: center;"> MRP </th>
                  <th style=" font-weight: 700; text-align: center;"> Retail Value </th>
                  <th style=" font-weight: 700; text-align: center;"> BHT Issue </th>
                  <th style=" font-weight: 700; text-align: center;"> Net Total </th>
                  <th style=" font-weight: 700; text-align: left;"> Margine </th>
                  <th style=" font-weight: 700; text-align: left;"> Discount </th>
                  <th style=" font-weight: 700; text-align: left;"> BHT No </th>
                  <th style=" font-weight: 700; text-align: left;"> MRN </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to pharmacyReportController.billItems not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td style=" text-align: left;"><label>Total</label></td>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: left;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.costValueTotal }}</span>
                  </td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.totalRetailValue }}</span>
                  </td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.totalPurchaseValue }}</span>
                  </td>
                  <td style=" text-align: right;">
                    <span>{{ displayValues.netTotal }}</span>
                  </td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                  <td style=" text-align: right;"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/bht-issue">bht-issue</button>
    </form>
  `,
})
export class BhtIssuePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; departmentTypeFilterValue: string; costValueTotal: number; totalRetailValue: number; totalPurchaseValue: number; netTotal: number } = { fromDate: '', toDate: '', departmentTypeFilterValue: '', costValueTotal: 0, totalRetailValue: 0, totalPurchaseValue: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; costValueTotal: number | null; totalRetailValue: number | null; totalPurchaseValue: number | null; netTotal: number | null } = { fromDate: null, toDate: null, costValueTotal: null, totalRetailValue: null, totalPurchaseValue: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-bht-issue-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getCostValueTotal().subscribe({
      next: (value) => { this.pharmacyReportController.costValueTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.costValueTotal', error); },
    });
    this.pharmacyReportControllerApi.getTotalRetailValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalRetailValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalRetailValue', error); },
    });
    this.pharmacyReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.pharmacyReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.netTotal', error); },
    });
  }
}
