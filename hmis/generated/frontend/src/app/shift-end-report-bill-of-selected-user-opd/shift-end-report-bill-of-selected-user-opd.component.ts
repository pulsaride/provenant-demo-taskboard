import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-end-report-bill-of-selected-user-opd',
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
      <button type="button" (click)="processShiftEndReportOpdCategory()" [disabled]="submitting()">Process by Category</button>
      <button type="button" (click)="processShiftEndReportOpdItem()" [disabled]="submitting()">Process by Item</button>
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.opdBundle.reportTemplateRows not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.opdBundle.reportTemplateRows not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.opdBundle.reportTemplateRows not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class ShiftEndReportBillOfSelectedUserOpdComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected processShiftEndReportOpdCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.processShiftEndReportOpdCategory().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processShiftEndReportOpdCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected processShiftEndReportOpdItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.processShiftEndReportOpdItem().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processShiftEndReportOpdItem', error);
        this.submitting.set(false);
      },
    });
  }
}
