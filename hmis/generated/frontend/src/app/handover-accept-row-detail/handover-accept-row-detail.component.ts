import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-accept-row-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateBackToPaymentHandoverAccept()" data-legacy-body>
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
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.date not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.selectedBundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:sortBy) -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.selectedBundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy, sortBy) -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.chequeValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.slipValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.ewalletValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.creditValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffWelfareValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.staffValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.voucherValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.iouValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.onlineSettlementValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.multiplePaymentMethodsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.agentValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientDepositValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.patientPointsValue not emitted: endpoint_not_available -->
    </form>
  `,
})
export class HandoverAcceptRowDetailComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateBackToPaymentHandoverAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateBackToPaymentHandoverAccept().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-accept');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToPaymentHandoverAccept', error);
        this.submitting.set(false);
      },
    });
  }
}
