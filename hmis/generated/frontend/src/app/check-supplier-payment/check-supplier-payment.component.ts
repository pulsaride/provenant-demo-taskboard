import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-check-supplier-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleCheckingSupplierPayment()" data-legacy-body>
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
      <!-- TODO(widget): call bound to supplierPaymentController.saveSupplierPayment not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Mark as Checked</button>
      <label>Supplier</label>
      <span>{{ displayValues.name }}</span>
      <label>Payment No</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Payment Method</label>
      <span>{{ displayValues.label }}</span>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Payment Creation Comments</label>
      <span>{{ displayValues.paymentGenerationComments }}</span>
      <label>Checking Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="5"></textarea>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.current.billItems not emitted: table_attributes_unsupported (column:class, column:headerText) -->
      <!-- TODO(p:ajax event=change listener=#&#123;supplierPaymentController.calTotal(supplierPaymentController.current)&#125; process=&#64;this update=&#64;all) bound to supplierPaymentController.current.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;supplierPaymentController.calTotal(supplierPaymentController.current)&#125; process=&#64;this update=&#64;all) bound to b.netValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CheckSupplierPaymentComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; deptId: string; label: string; total: number; netTotal: number; paymentGenerationComments: string } = { name: '', deptId: '', label: '', total: 0, netTotal: 0, paymentGenerationComments: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/check_supplier_payment.xhtml@10272)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/check_supplier_payment.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_purchase_bill?faces-redirect=true" -> /view-purchase-bill; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/check_supplier_payment.xhtml)

  protected settleCheckingSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: supplierPaymentController.settleCheckingSupplierPayment
    // business logic not yet extracted for settleCheckingSupplierPayment — see eir::uir's module docs
    console.warn("settleCheckingSupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
