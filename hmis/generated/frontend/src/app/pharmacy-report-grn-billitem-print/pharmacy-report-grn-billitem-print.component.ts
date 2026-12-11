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
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerPharmacyGrnBillItemDTOSView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-billitem-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> GRN Bill Item Report </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              <label>From Date : </label>
              &#160;&#160;
              <span>{{ displayValues.fromDate }}</span>
              <label>-</label>
              <label>To Date :</label>
              &#160;&#160;
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="width: 25mm; text-align: center;">PO Number</th>
                  <th style="width: 25mm; text-align: center;">GRN Number</th>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <th style="text-align: right;">Supplier Name</th>
                  <th style="text-align: right;">Item Name</th>
                  <th style="text-align: right;">Free Quantity</th>
                  <th style="text-align: right;">Purchase Rate</th>
                  <th style="text-align: right;">Free Qty Value</th>
                  <th style="text-align: right;">Order Quantity</th>
                  <th style="text-align: right;">Department</th>
                </tr>
              </thead>
              <tbody>
                @for (i of pharmacySaleReportController.pharmacyGrnBillItemDTOS; track $index) {
                  <tr>
                    <td>{{ i.poNo }}</td>
                    <td>
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right;"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                    <td style="text-align: right;">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
                    </td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="6" style="text-align: left; font-weight: 700;"> Total </td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.totalFreeQuantity }}</span>
                  </td>
                  <td></td>
                  <td style="text-align: right;">
                    <span>{{ displayValues.totalPurchaseValue }}</span>
                  </td>
                  <td></td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-report-grn-billitem" [queryParams]="conversation.carried()">pharmacy-report-grn-billitem</button>
    </form>
  `,
})
export class PharmacyReportGrnBillitemPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalFreeQuantity: number; totalPurchaseValue: number } = { fromDate: '', toDate: '', totalFreeQuantity: 0, totalPurchaseValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalFreeQuantity: number | null; totalPurchaseValue: number | null; pharmacyGrnBillItemDTOS: PharmacySaleReportControllerPharmacyGrnBillItemDTOSView[] } = { fromDate: null, toDate: null, totalFreeQuantity: null, totalPurchaseValue: null, pharmacyGrnBillItemDTOS: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-grn-billitem-print-xhtml');
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalFreeQuantity().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalFreeQuantity = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalFreeQuantity', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPurchaseValue', error); },
    });
    this.pharmacySaleReportControllerApi.getPharmacyGrnBillItemDTOS().subscribe({
      next: (value) => { this.pharmacySaleReportController.pharmacyGrnBillItemDTOS = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.pharmacyGrnBillItemDTOS', error); },
    });
  }
}
