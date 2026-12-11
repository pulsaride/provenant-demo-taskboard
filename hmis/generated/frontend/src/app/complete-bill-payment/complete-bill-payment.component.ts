import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerCompletePaymentRequest } from '../api/models';

@Component({
  selector: 'app-complete-bill-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="completePayment()" data-legacy-body>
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
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="paymentCompletionComments" formControlName="paymentCompletionComments" class="form-control m-1"></textarea>
      <button type="submit" class="m-1" [disabled]="submitting()">Complete</button>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.label }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
    </form>
  `,
})
export class CompleteBillPaymentComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; createdAt: string; deptId: string; label: string; name: string; total: number; discount: number } = { netTotal: 0, createdAt: '', deptId: '', label: '', name: '', total: 0, discount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentCompletionComments: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  protected completePayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/dealerPayment/complete_bill_payment.xhtml)
    const body = { billPaymentCompletionComments: this.form.getRawValue().paymentCompletionComments } as unknown as SupplierPaymentControllerCompletePaymentRequest;
    this.supplierPaymentControllerApi.completePayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('completePayment', error);
        this.submitting.set(false);
      },
    });
  }
}
