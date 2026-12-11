import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';

@Component({
  selector: 'app-report-inward-payment-by-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Detailed BHT Issuing Bill Items</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>Department</label></td>
                  <td>
                    <!-- TODO(widget): p:autoComplete bound to dept not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                  <td><label>From</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                  </td>
                  <td><label>To</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.billItem not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ReportInwardPaymentByBillItemComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected mdInwardReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected reportsTransfer: { purchaseValue: number | null } = { purchaseValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/report_inward_payment_by_bill_item.xhtml@1891)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-report-inward-payment-by-bill-item-xhtml');
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.reportsTransferApi.getPurchaseValue().subscribe({
      next: (value) => { this.reportsTransfer.purchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.purchaseValue', error); },
    });
  }
}
