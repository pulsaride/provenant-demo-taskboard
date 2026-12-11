import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-shift-end-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <label>User</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>User Name</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.name }}</span>
      <label>Shift Start</label>
      <label>Shift Start Date</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billDate }}</span>
      <label>Shift Start Time</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billTime }}</span>
      <label>Shift End</label>
      <label>Shift End Date</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billDate }}</span>
      <label>Shift End Time</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.billTime }}</span>
      <label>Total Value</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.netTotal }}</span>
      <label class="font-weight-bold">Payment Method</label>
      <label class="font-weight-bold">Collected Amount</label>
      <label>Cash</label>
      <span>{{ displayValues.cashValue }}</span>
      <label>Card</label>
      <span>{{ displayValues.cardValue }}</span>
      <label>Cheque</label>
      <span>{{ displayValues.chequeValue }}</span>
      <label>Slip</label>
      <span>{{ displayValues.slipValue }}</span>
      <label>E-Wallet</label>
      <span>{{ displayValues.ewalletValue }}</span>
      <label>On Call</label>
      <span>{{ displayValues.onCallValue }}</span>
      <label>Multiple Payment Methods</label>
      <span>{{ displayValues.multiplePaymentMethodsValue }}</span>
      <label>Staff</label>
      <span>{{ displayValues.staffValue }}</span>
      <label>Credit</label>
      <span>{{ displayValues.creditValue }}</span>
      <label>Staff Welfare</label>
      <span>{{ displayValues.staffWelfareValue }}</span>
      <label>Voucher</label>
      <span>{{ displayValues.voucherValue }}</span>
      <label>IOU</label>
      <span>{{ displayValues.iouValue }}</span>
      <label>Agent</label>
      <span>{{ displayValues.agentValue }}</span>
      <label>Patient Deposit</label>
      <span>{{ displayValues.patientDepositValue }}</span>
      <label>Patient Points</label>
      <span>{{ displayValues.patientPointsValue }}</span>
      <label>Online Settlement</label>
      <span>{{ displayValues.onlineSettlementValue }}</span>
    </form>
  `,
})
export class ShiftEndPrintComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string; billDate: string; billTime: string; netTotal: number; cashValue: number; cardValue: number; chequeValue: number; slipValue: number; ewalletValue: number; onCallValue: number; multiplePaymentMethodsValue: number; staffValue: number; creditValue: number; staffWelfareValue: number; voucherValue: number; iouValue: number; agentValue: number; patientDepositValue: number; patientPointsValue: number; onlineSettlementValue: number } = { nameWithTitle: '', name: '', billDate: '', billTime: '', netTotal: 0, cashValue: 0, cardValue: 0, chequeValue: 0, slipValue: 0, ewalletValue: 0, onCallValue: 0, multiplePaymentMethodsValue: 0, staffValue: 0, creditValue: 0, staffWelfareValue: 0, voucherValue: 0, iouValue: 0, agentValue: 0, patientDepositValue: 0, patientPointsValue: 0, onlineSettlementValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/shift_end_print.xhtml)
}
