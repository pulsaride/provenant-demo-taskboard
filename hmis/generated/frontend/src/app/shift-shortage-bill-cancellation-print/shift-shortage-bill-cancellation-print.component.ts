import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-shortage-bill-cancellation-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCashierShiftBillSearchWithTodayResults()" data-legacy-body>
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
      <button type="submit" class="ui-button-info" [disabled]="submitting()">View Shortage Bills</button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.creater.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.billedBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.billedBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.billedBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.billedBill.fromWebUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.total not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ShiftShortageBillCancellationPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateToCashierShiftBillSearchWithTodayResults(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCashierShiftBillSearchWithTodayResults().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-shift-bill-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierShiftBillSearchWithTodayResults', error);
        this.submitting.set(false);
      },
    });
  }
}
