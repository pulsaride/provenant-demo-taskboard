import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerSettleApproveSupplierPaymentRequest } from '../api/models';

@Component({
  selector: 'app-approve-supplier-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleApproveSupplierPayment()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Approve Payment</button>
      <label>Supplier</label>
      <span>{{ displayValues.name }}</span>
      <label>Payment No</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Payment Method</label>
      <span>{{ displayValues.label }}</span>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Approval Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="paymentApprovalComments" formControlName="paymentApprovalComments" class="w-100" rows="5"></textarea>
      <!-- TODO(widget-attributes): attributes bound to paymentApprovalComments not reproduced: validation_message:requiredMessage -->
      <label>Generation at</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Generation By</label>
      <span>{{ displayValues.name }}</span>
      <label>Payment Generation Comments</label>
      <span>{{ displayValues.paymentGenerationComments }}</span>
      <label>Checked at</label>
      <span>{{ displayValues.completedAt }}</span>
      <label>Checked by</label>
      <span>{{ displayValues.name }}</span>
      <label>Checking Comments</label>
      <span>{{ displayValues.comments }}</span>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.current.billItems not emitted: table_attributes_unsupported (column:class, column:headerText) -->
    </form>
  `,
})
export class ApproveSupplierPaymentComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; deptId: string; label: string; total: number; discount: number; netTotal: number; createdAt: string; paymentGenerationComments: string; completedAt: string; comments: string } = { name: '', deptId: '', label: '', total: 0, discount: 0, netTotal: 0, createdAt: '', paymentGenerationComments: '', completedAt: '', comments: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentApprovalComments: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/approve_supplier_payment.xhtml@11820)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/approve_supplier_payment.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_purchase_bill?faces-redirect=true" -> /view-purchase-bill; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/approve_supplier_payment.xhtml)

  protected settleApproveSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentPaymentApprovalComments: this.form.getRawValue().paymentApprovalComments } as unknown as SupplierPaymentControllerSettleApproveSupplierPaymentRequest;
    this.supplierPaymentControllerApi.settleApproveSupplierPayment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleApproveSupplierPayment', error);
        this.submitting.set(false);
      },
    });
  }
}
