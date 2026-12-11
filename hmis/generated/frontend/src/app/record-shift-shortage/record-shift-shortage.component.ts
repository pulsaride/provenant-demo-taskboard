import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerRecordAndSettleShiftShortageRequest } from '../api/models';

@Component({
  selector: 'app-record-shift-shortage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="recordAndSettleShiftShortage()" data-legacy-body>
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
      <label for="paidValue" class="fw-medium mb-1 d-block">Shortage Amount (Cash)</label>
      <input id="paidValue" type="text" formControlName="paidValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <label for="comments" class="fw-medium mb-1 d-block">Comments</label>
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <button type="submit" class="ui-button-success" [disabled]="submitting()">Record Shortage</button>
    </form>
  `,
})
export class RecordShiftShortageComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    paidValue: [0],
    comments: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/record_shift_shortage.xhtml)

  protected recordAndSettleShiftShortage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/record_shift_shortage.xhtml)
    const body = { currentBillComments: this.form.getRawValue().comments, currentPaymentPaidValue: this.form.getRawValue().paidValue } as unknown as FinancialTransactionControllerRecordAndSettleShiftShortageRequest;
    this.financialTransactionControllerApi.recordAndSettleShiftShortage(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recordAndSettleShiftShortage', error);
        this.submitting.set(false);
      },
    });
  }
}
