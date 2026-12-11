import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { MdInwardReportControllerListInwardPaymentBillRequest } from '../api/models';

@Component({
  selector: 'app-report-inward-payment-by-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listInwardPaymentBill()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Inward Payment Bill Items</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>From</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
            <label>To</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="submit" [disabled]="submitting()">Fill</button>
                  </td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.bil not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.cancel not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
            <table class="ui-panelgrid noBorder normalFont">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Bill Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.totalValue }}</span>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Net Cancel Bill Total</label></td>
                  <td class="ui-panelgrid-cell">
                    <span>{{ displayValues.cancelledTotal }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class ReportInwardPaymentByBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalValue: number; cancelledTotal: number } = { totalValue: 0, cancelledTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected mdInwardReportController: { fromDate: string | null; toDate: string | null; billedCashValue: number | null; billedCreditCardValue: number | null; billedCreditValue: number | null; billedChequeValue: number | null; billedSlipValue: number | null; billedAgentValue: number | null; cancelledCashValue: number | null; cancelledCreditCardValue: number | null; cancelledCreditValue: number | null; cancelledChequeValue: number | null; cancelledSlipValue: number | null; cancelledAgentValue: number | null; totalValue: number | null; cancelledTotal: number | null } = { fromDate: null, toDate: null, billedCashValue: null, billedCreditCardValue: null, billedCreditValue: null, billedChequeValue: null, billedSlipValue: null, billedAgentValue: null, cancelledCashValue: null, cancelledCreditCardValue: null, cancelledCreditValue: null, cancelledChequeValue: null, cancelledSlipValue: null, cancelledAgentValue: null, totalValue: null, cancelledTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/report_inward_payment_by_bill.xhtml@1459)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-report-inward-payment-by-bill-xhtml');
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.mdInwardReportControllerApi.getBilledCashValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedCashValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedCashValue', error); },
    });
    this.mdInwardReportControllerApi.getBilledCreditCardValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedCreditCardValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedCreditCardValue', error); },
    });
    this.mdInwardReportControllerApi.getBilledCreditValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedCreditValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedCreditValue', error); },
    });
    this.mdInwardReportControllerApi.getBilledChequeValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedChequeValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedChequeValue', error); },
    });
    this.mdInwardReportControllerApi.getBilledSlipValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedSlipValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedSlipValue', error); },
    });
    this.mdInwardReportControllerApi.getBilledAgentValue().subscribe({
      next: (value) => { this.mdInwardReportController.billedAgentValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.billedAgentValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledCashValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledCashValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledCashValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledCreditCardValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledCreditCardValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledCreditCardValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledCreditValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledCreditValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledCreditValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledChequeValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledChequeValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledChequeValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledSlipValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledSlipValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledSlipValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledAgentValue().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledAgentValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledAgentValue', error); },
    });
    this.mdInwardReportControllerApi.getTotalValue().subscribe({
      next: (value) => { this.mdInwardReportController.totalValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.totalValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledTotal().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledTotal = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledTotal', error); },
    });
  }

  protected listInwardPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as MdInwardReportControllerListInwardPaymentBillRequest;
    this.mdInwardReportControllerApi.listInwardPaymentBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listInwardPaymentBill', error);
        this.submitting.set(false);
      },
    });
  }
}
