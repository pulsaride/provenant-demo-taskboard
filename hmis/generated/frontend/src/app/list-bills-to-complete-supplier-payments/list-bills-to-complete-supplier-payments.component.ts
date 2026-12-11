import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest } from '../api/models';

@Component({
  selector: 'app-list-bills-to-complete-supplier-payments',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillApprovedSupplierPaymentsToComplete()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Pharmacy Credit Bills to Mark as Complete </button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:class, column:sortBy, selectionMode, selectionPageOnly, selectionRowMode) -->
    </form>
  `,
})
export class ListBillsToCompleteSupplierPaymentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; netTotal: number | null } = { fromDate: null, toDate: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToCompleteSupplierPayment(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/list_bills_to_complete_supplier_payments.xhtml)
  // TODO(nav): outcome "/dealerPayment/complete_approved_and_settled_supplier_payment?faces-redirect=true" -> /complete-approved-and-settled-supplier-payment; action method navigateToCompleteSupplierPayment(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/list_bills_to_complete_supplier_payments.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewSupplierPaymentVoucher(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/list_bills_to_complete_supplier_payments.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_supplier_payment_voucher?faces-redirect=true" -> /view-supplier-payment-voucher; action method navigateToViewSupplierPaymentVoucher(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/list_bills_to_complete_supplier_payments.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.fromDate', error); },
    });
    this.supplierPaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.supplierPaymentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.toDate', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
  }

  protected fillApprovedSupplierPaymentsToComplete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest;
    this.supplierPaymentControllerApi.fillApprovedSupplierPaymentsToComplete(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillApprovedSupplierPaymentsToComplete', error);
        this.submitting.set(false);
      },
    });
  }
}
