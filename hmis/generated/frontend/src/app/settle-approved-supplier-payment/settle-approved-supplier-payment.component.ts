import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-settle-approved-supplier-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleApprovedSupplierPayment()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Settle</button>
      <label>Supplier</label>
      <span>{{ displayValues.name }}</span>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Payment Details</label>
      <label>Total</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Discount</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Net Total</label>
      <!-- TODO(widget): p:inputText bound to netTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Payment Generation</label>
      <!-- TODO(widget): output bound to supplierPaymentController.current.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.paymentGenerationComments not emitted: endpoint_not_available -->
      <label>Payment Checking</label>
      <!-- TODO(widget): output bound to supplierPaymentController.current.completedBy.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.completedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.comments not emitted: endpoint_not_available -->
      <label>Payment Approval</label>
      <!-- TODO(widget): output bound to supplierPaymentController.current.paymentApprovedBy.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.paymentApprovedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.paymentApprovalComments not emitted: endpoint_not_available -->
      <label>Settling Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="paymentCompletionComments" formControlName="paymentCompletionComments" class="w-100"></textarea>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.current.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="acPayeeOnly" type="checkbox" formControlName="acPayeeOnly" />
      <label for="acPayeeOnly">A/C Payee Only</label>
      <!-- TODO(widget-attributes): attributes bound to acPayeeOnly not reproduced: class, label -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;all) bound to acPayeeOnly: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class SettleApprovedSupplierPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentCompletionComments: [''],
    acPayeeOnly: [false],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected supplierPaymentController: { acPayeeOnly: boolean | null } = { acPayeeOnly: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/settle_approved_supplier_payment.xhtml@12178)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.supplierPaymentControllerApi.getAcPayeeOnly().subscribe({
      next: (value) => { this.supplierPaymentController.acPayeeOnly = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.acPayeeOnly */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('supplierPaymentController.acPayeeOnly', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settleApprovedSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: supplierPaymentController.settleApprovedSupplierPayment
    // business logic not yet extracted for settleApprovedSupplierPayment — see eir::uir's module docs
    console.warn("settleApprovedSupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
