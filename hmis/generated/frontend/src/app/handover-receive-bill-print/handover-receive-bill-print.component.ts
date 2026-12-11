import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-receive-bill-print',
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
      <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Cashier Index </button>
      <button type="button" (click)="navigateToReceiveFundTransferBillsForMe()" [disabled]="submitting()">To List Fund Transfers for me to Receive </button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.fromStaff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
    </form>
  `,
})
export class HandoverReceiveBillPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateToFinancialTransactionIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFinancialTransactionIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-cashier-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReceiveFundTransferBillsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToReceiveFundTransferBillsForMe
    // business logic not yet extracted for navigateToReceiveFundTransferBillsForMe — see eir::uir's module docs
    console.warn("navigateToReceiveFundTransferBillsForMe: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /fund-transfer-bills-for-me-to-receive; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/handover_receive_bill_print.xhtml)
    this.submitting.set(false);
  }
}
