import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerSettleHandoverProofMissingBillRequest } from '../api/models';

@Component({
  selector: 'app-settle-handover-proof-missing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleHandoverProofMissingBill()" data-legacy-body>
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
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.idStr not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <button type="submit" [disabled]="submitting()">Confirm Settlement</button>
    </form>
  `,
})
export class SettleHandoverProofMissingComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    paidValue: [0],
    comments: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected settleHandoverProofMissingBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/settle_handover_proof_missing.xhtml)
    const body = { currentBillComments: this.form.getRawValue().comments, currentPaymentPaidValue: this.form.getRawValue().paidValue } as unknown as FinancialTransactionControllerSettleHandoverProofMissingBillRequest;
    this.financialTransactionControllerApi.settleHandoverProofMissingBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleHandoverProofMissingBill', error);
        this.submitting.set(false);
      },
    });
  }
}
