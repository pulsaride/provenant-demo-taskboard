import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-pay-supplier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleSupplierPayment()" data-legacy-body>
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
      <label>Total</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-5">Discount</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-5">Net Total</label>
      <!-- TODO(widget): p:inputText bound to netTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForSupplierPaymentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Payment Details</label>
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments"></textarea>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.selectedBillItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event= listener=#&#123;supplierPaymentController.calculateTotalBySelectedBillItems&#125; process=txtDiscount update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.current.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur listener=#&#123;supplierPaymentController.changeNetValueListener(b)&#125; process=&#64;this update=&#64;all) bound to b.netValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaySupplierComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForSupplierPaymentsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
  });


  protected enumController: { paymentMethodsForSupplierPayments: Record<string, string>[] } = { paymentMethodsForSupplierPayments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/pay_supplier.xhtml@9811)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsForSupplierPayments().subscribe({
      next: (value) => { this.enumController.paymentMethodsForSupplierPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForSupplierPayments', error); },
    });
    this.enumControllerApi.getPaymentMethodsForSupplierPayments().subscribe({
      next: (value) => { this.paymentMethodsForSupplierPaymentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForSupplierPayments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForSupplierPaymentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settleSupplierPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: supplierPaymentController.settleSupplierPayment
    // business logic not yet extracted for settleSupplierPayment — see eir::uir's module docs
    console.warn("settleSupplierPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
