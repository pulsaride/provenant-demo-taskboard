import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-accept-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <!-- TODO(widget): p:badge bound to nameWithTitle not emitted: widget_not_proven -->
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <label>Shift End Bill ID</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Shift Ended At</label>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.total }}</span>
      <button type="button" (click)="acceptHandoverBillAndWriteToCashbook()" [disabled]="submitting()">Accept Handover &amp; Write to Cashbook</button>
      <button type="button" (click)="rejectToReceiveHandoverBill()" [disabled]="submitting()">Reject</button>
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cashHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.chequeValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.chequeHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.slipValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.slipHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.ewalletValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.ewalletValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientDepositValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientDepositHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onCallValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onCallHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.multiplePaymentMethodsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.multiplePaymentMethodsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.creditValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.creditHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffWelfareValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffWelfareHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.voucherValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.voucherHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.iouValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.iouHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.agentValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.agentHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientPointsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientPointsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onlineSettlementValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onlineSettlementHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.bundles not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action) bound to financialTransactionController.navigateToViewIndividualShiftForHandover: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HandoverAcceptViewComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; id: number; createdAt: string; total: number } = { deptId: '', id: 0, createdAt: '', total: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method financialTransactionController.navigateToSelectPaymentsForHandoverAccept(path, literal): argument binding unproven, no call emitted (source: src/main/webapp/cashier/handover_accept_view.xhtml)

  protected acceptHandoverBillAndWriteToCashbook(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/handover_accept_view.xhtml)
    // TODO(nav): outcome "/cashier/handover_accept_bill_print?faces-redirect=true" -> /handover-accept-bill-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_accept_view.xhtml)
    this.financialTransactionControllerApi.acceptHandoverBillAndWriteToCashbook().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('acceptHandoverBillAndWriteToCashbook', error);
        this.submitting.set(false);
      },
    });
  }

  protected rejectToReceiveHandoverBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/handover_accept_view.xhtml)
    this.financialTransactionControllerApi.rejectToReceiveHandoverBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('rejectToReceiveHandoverBill', error);
        this.submitting.set(false);
      },
    });
  }
}
