import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-end-report-bill-of-selected-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processShiftEndReport()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.createdAt not emitted: endpoint_not_available -->
      <button type="button" routerLink="/shift-end-summery-bill-of-selected-user">shift-end-summery-bill-of-selected-user</button>
    </form>
  `,
})
export class ShiftEndReportBillOfSelectedUserComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected processShiftEndReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.processShiftEndReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processShiftEndReport', error);
        this.submitting.set(false);
      },
    });
  }
}
