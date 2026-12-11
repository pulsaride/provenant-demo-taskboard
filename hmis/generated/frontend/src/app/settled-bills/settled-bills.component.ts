import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerFillSettledCreditBillsRequest, SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest, SupplierPaymentControllerFillSettledCreditStoreBillsRequest } from '../api/models';

@Component({
  selector: 'app-settled-bills',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="button" (click)="fillSettledCreditPharmacyBills()" [disabled]="submitting()">Pharmacy Credit Bills Settled</button>
      <button type="button" (click)="fillSettledCreditStoreBills()" [disabled]="submitting()">Store Credit Bills Settled</button>
      <button type="button" (click)="fillSettledCreditBills()" [disabled]="submitting()">All Credit Bills Settled</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:class, column:selectionBox, column:sortBy, selection, selectionMode, selectionPageOnly, selectionRowMode) -->
    </form>
  `,
})
export class SettledBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; netTotal: number | null; refundAmount: number | null; paidAmount: number | null; balance: number | null } = { fromDate: null, toDate: null, netTotal: null, refundAmount: null, paidAmount: null, balance: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method findAndnavigateToViewSupplierPaymentVoucher(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/settled_bills.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_supplier_payment_voucher?faces-redirect=true" -> /view-supplier-payment-voucher; action method findAndnavigateToViewSupplierPaymentVoucher(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/settled_bills.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/settled_bills.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_purchase_bill?faces-redirect=true" -> /view-purchase-bill; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/settled_bills.xhtml)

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
    this.supplierPaymentControllerApi.getRefundAmount().subscribe({
      next: (value) => { this.supplierPaymentController.refundAmount = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.refundAmount', error); },
    });
    this.supplierPaymentControllerApi.getPaidAmount().subscribe({
      next: (value) => { this.supplierPaymentController.paidAmount = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.paidAmount', error); },
    });
    this.supplierPaymentControllerApi.getBalance().subscribe({
      next: (value) => { this.supplierPaymentController.balance = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.balance', error); },
    });
  }

  protected fillSettledCreditPharmacyBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest;
    this.supplierPaymentControllerApi.fillSettledCreditPharmacyBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSettledCreditPharmacyBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillSettledCreditStoreBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillSettledCreditStoreBillsRequest;
    this.supplierPaymentControllerApi.fillSettledCreditStoreBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSettledCreditStoreBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillSettledCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillSettledCreditBillsRequest;
    this.supplierPaymentControllerApi.fillSettledCreditBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSettledCreditBills', error);
        this.submitting.set(false);
      },
    });
  }
}
