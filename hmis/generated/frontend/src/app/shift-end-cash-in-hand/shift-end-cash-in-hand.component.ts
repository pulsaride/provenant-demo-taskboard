import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-shift-end-cash-in-hand',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleRecordingShiftEndCashInHand()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">&#160;&#160;Record Shift End Cash in Hand</button>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <!-- TODO(widget): output bound to financialTransactionController.bundle.grandHandoverActualTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.paymentMethodHandoverTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.bundle.calculateTotalHandoverByDenominationQuantities()&#125; process=txtDenoQtyHandover update=txtDenoVal :#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;financialTransactionController.bundle.calculateTotalHandoverByDenominationQuantities()&#125; process=txtCashLumpSum update=:#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125; :growl) bound to cashRow.denominationValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax async=true event=blur listener=#&#123;financialTransactionController.bundle.calculateTotalHandoverByPaymentMethodTransactions()&#125; process=txtPaymentMethodHandover update=:#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125; :growl) bound to pmRow.denominationValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ShiftEndCashInHandComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; deptId: string } = { nameWithTitle: '', createdAt: '', deptId: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected settleRecordingShiftEndCashInHand(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleRecordingShiftEndCashInHand
    // business logic not yet extracted for settleRecordingShiftEndCashInHand — see eir::uir's module docs
    console.warn("settleRecordingShiftEndCashInHand: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/shift_end_cash_in_hand.xhtml)
    // TODO(nav): outcome "/cashier/shift_end_cash_in_hand_print?faces-redirect=true" -> /cashier-shift-end-cash-in-hand-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/shift_end_cash_in_hand.xhtml)
    this.submitting.set(false);
  }
}
