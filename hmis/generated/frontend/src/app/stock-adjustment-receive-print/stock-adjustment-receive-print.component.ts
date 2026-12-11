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
import { PharmacyReportControllerBillItemsDtosView } from '../api/models';

@Component({
  selector: 'app-stock-adjustment-receive-print',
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
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.site.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.department.name not emitted: endpoint_not_available -->
            <div class="d-flex justify-content-center" style=" font-size: 11px;">
              <div class="d-flex gap-3">
                From Date :
                <span>{{ displayValues.fromDate }}</span>
              </div>
              |
              <div class="d-flex gap-3">
                To Date :
                <span>{{ displayValues.toDate }}</span>
              </div>
            </div>
            <div class="text-center mb-2" style="font-size:11px;">
              Department Type :
              <span>{{ displayValues.departmentTypeFilterValue }}</span>
            </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 12px;"> Stock Adjustment Receive Report </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 32mm; font-weight: 700; text-align: left;"> Date </th>
                  <th style="width: 17mm;font-weight: 700; text-align: center;"> Item Name </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Code </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Doc No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Batch Code </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> QTY </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Cost Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Cost Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Sale Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Sale Value </th>
                </tr>
              </thead>
              <tbody>
                @for (row of pharmacyReportController.billItemsDtos; track $index) {
                  <tr>
                    <td style="width: 32mm; text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td style="width: 17mm; text-align: left;"> {{ row.itemName }} </td>
                    <td style="width: 17mm; text-align: left;"> {{ row.itemCode }} </td>
                    <td style="width: 17mm; text-align: left;"> {{ row.billDeptId }} </td>
                    <td style="width: 17mm; text-align: left;"> {{ row.batchNo }} </td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td style="width: 32mm; text-align: left;"><label>Total :</label></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;"></td>
                  <td style="width: 17mm; text-align: right;">
                    <span>{{ displayValues.netTotal }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/stock-adjustment-receive">stock-adjustment-receive</button>
    </form>
  `,
})
export class StockAdjustmentReceivePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; departmentTypeFilterValue: string; netTotal: number } = { fromDate: '', toDate: '', departmentTypeFilterValue: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; netTotal: number | null; billItemsDtos: PharmacyReportControllerBillItemsDtosView[] } = { fromDate: null, toDate: null, netTotal: null, billItemsDtos: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-stock-adjustment-receive-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.pharmacyReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.netTotal', error); },
    });
    this.pharmacyReportControllerApi.getBillItemsDtos().subscribe({
      next: (value) => { this.pharmacyReportController.billItemsDtos = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.billItemsDtos', error); },
    });
  }
}
