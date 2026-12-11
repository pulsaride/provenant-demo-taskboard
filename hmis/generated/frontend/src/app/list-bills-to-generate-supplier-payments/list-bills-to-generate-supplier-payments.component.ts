import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerFillPharmacyDueRequest, SupplierPaymentControllerFillUnsettledCreditBillsRequest, SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest, SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest, SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest } from '../api/models';

@Component({
  selector: 'app-list-bills-to-generate-supplier-payments',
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
      <button type="button" (click)="fillUnsettledCreditPharmacyBills()" [disabled]="submitting()">Pharmacy GRNs to Generate Payments</button>
      <button type="button" (click)="fillUnsettledCreditStoreBills()" [disabled]="submitting()">Store Credit Bills to Generate Payments</button>
      <button type="button" (click)="fillUnsettledCreditBills()" [disabled]="submitting()">All Credit Bills to Generate Payments</button>
      <button type="button" (click)="navigateToPrepareSupplierPaymentForAllSelectedBills()" [disabled]="submitting()">Generate for All Selected Bills</button>
      <button type="button" (click)="fillPharmacyDue()" [disabled]="submitting()">List GRNs to Settle Payment (Old Method for Developers to Cross Check)</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (ajax, column:class, column:selectionBox, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:ajax event=toggleSelect process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=filter process=&#64;this) bound to supplierPaymentController.bills: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ListBillsToGenerateSupplierPaymentsComponent implements OnInit {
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
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToPrepareSupplierPayment(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)
  // TODO(nav): outcome "/dealerPayment/generate_supplier_payment?faces-redirect=true" -> /generate-supplier-payment; action method navigateToPrepareSupplierPayment(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)
  // TODO(nav): outcome "/dealerPayment/view_purchase_bill?faces-redirect=true" -> /view-purchase-bill; action method navigateToViewProcurementBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)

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

  protected fillUnsettledCreditPharmacyBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditPharmacyBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditPharmacyBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillUnsettledCreditStoreBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditStoreBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditStoreBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillUnsettledCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillUnsettledCreditBillsRequest;
    this.supplierPaymentControllerApi.fillUnsettledCreditBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUnsettledCreditBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPrepareSupplierPaymentForAllSelectedBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)
    // TODO(nav): outcome "/dealerPayment/generate_supplier_payment?faces-redirect=true" -> /generate-supplier-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dealerPayment/list_bills_to_generate_supplier_payments.xhtml)
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest;
    this.supplierPaymentControllerApi.navigateToPrepareSupplierPaymentForAllSelectedBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPrepareSupplierPaymentForAllSelectedBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillPharmacyDue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SupplierPaymentControllerFillPharmacyDueRequest;
    this.supplierPaymentControllerApi.fillPharmacyDue(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmacyDue', error);
        this.submitting.set(false);
      },
    });
  }
}
