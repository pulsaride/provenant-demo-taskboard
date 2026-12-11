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
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-grn-detailed-view',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> GRN Detailed Report Print <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            <div class="d-flex justify-content-center mt-2" style="font-size:12px; flex-wrap:wrap; gap:16px;">
              <div class="d-flex gap-2">
                From Date
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                To Date
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div class="d-flex gap-2"> Site <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Store <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Item <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Category <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Dosage Form <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2">
                Department Type
                <span>{{ displayValues.selectedDepartmentTypesString }}</span>
              </div>
              <div class="d-flex gap-2">
                Report Type
                <span>{{ displayValues.reportType }}</span>
              </div>
            </div>
          </div>
          <div style="font-size: 6px;">
            <table style="font-size: 6px; width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="width: 5mm; font-weight: 700; font-size: 6px;"> S.No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left; font-size: 6px;"> GRN No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left; font-size: 6px;"> PO No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left; font-size: 6px;"> Invoice No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left; font-size: 6px;"> Store Name </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left; font-size: 6px;"> Item Category </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Dosage Form </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Code </th>
                  <th style="width: 10mm; font-weight: 700; text-align: right; font-size: 6px;"> Item </th>
                  <th style="width: 10mm; font-weight: 700; text-align: right; font-size: 6px;"> Receiving Time </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Qty </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> UOM </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Rate </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Batch </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Expiry Date </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Supplier </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> MRP </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Discount </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Amount </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> Total Amount </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> PO Sub Total </th>
                  <th style="width: 10mm; font-weight: 700; text-align: center; font-size: 6px;"> GRN Sub Total </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.bills not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr style="font-size: 6px;">
                  <td colspan="20" style="width: 90mm; text-align: center; font-size: 6px;"> Total </td>
                  <td style="width: 10mm; text-align: right; font-size: 6px;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 10mm; text-align: right; font-size: 6px;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/reports-inventory-reports-grn" [queryParams]="conversation.carried()">reports-inventory-reports-grn</button>
    </form>
  `,
})
export class GrnDetailedViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; selectedDepartmentTypesString: string; reportType: string } = { fromDate: '', toDate: '', selectedDepartmentTypesString: '', reportType: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; reportType: string | null } = { fromDate: null, toDate: null, reportType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-grn-detailed-view-xhtml');
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmacyControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyController.reportType = value;  },
      error: (error: unknown) => { console.error('pharmacyController.reportType', error); },
    });
  }
}
