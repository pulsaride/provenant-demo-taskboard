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
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { PharmacyReportControllerDtoListView } from '../api/models';

@Component({
  selector: 'app-direct-purchase-summery-report-print',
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
        <!-- TODO(ui_text): html_element_not_carried:script -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;margin-bottom: 5px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> Direct Purchase Summary Report </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              From Date -
              <span>{{ displayValues.fromDate }}</span>
              To Date -
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> S.No. </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Bill Id </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Item Name </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Bill No </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px; min-width: 150px;"> Order Date </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Quantity </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Free Quantity </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Purchase Rate </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Purchase Value </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Sale Rate </th>
                  <th style="font-weight: 700; text-align: center; padding: 4px;"> Sale Value </th>
                </tr>
              </thead>
              <tbody>
                @for (item of pharmacyReportController.dtoList; track $index) {
                  <tr>
                    <td style="font-weight: 500; text-align: center; padding: 4px;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td style="font-weight: 500; text-align: left; padding: 4px;"> {{ item.billId }} </td>
                    <td style="font-weight: 500; text-align: left; padding: 4px;"> {{ item.itemName }} </td>
                    <td style="font-weight: 500; text-align: left; padding: 4px;"> {{ item.billNo }} </td>
                    <td style="font-weight: 500; text-align: left; padding: 4px;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                    <td style="font-weight: 500; text-align: right; padding: 4px;"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="8" style="text-align: center; font-weight: 700; padding: 4px;"> Total Values </td>
                  <td style="text-align: right; font-weight: 700; padding: 4px;"><span class="totalPValue">0.00</span></td>
                  <td style="padding: 4px;"></td>
                  <td style="text-align: right; font-weight: 700; padding: 4px;"><span class="totalSValue">0.00</span></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/direct-purchase-summery-report" [queryParams]="conversation.carried()">direct-purchase-summery-report</button>
    </form>
  `,
})
export class DirectPurchaseSummeryReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; dtoList: PharmacyReportControllerDtoListView[] } = { fromDate: null, toDate: null, dtoList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-direct-purchase-summery-report-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getDtoList().subscribe({
      next: (value) => { this.pharmacyReportController.dtoList = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.dtoList', error); },
    });
  }
}
