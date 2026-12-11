import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-bill-dealor-all',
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
      <button type="button" (click)="settlePaymentsOfSelectedSupplierBills()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <label class="mx-3">Supplier</label>
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="fillInstitutionBillsToSettle()" [disabled]="submitting()">List Supplier Bills</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.billItems not emitted: table_attributes_unsupported (ajax, column:class, column:headerText, column:selectionBox, selection, selectionMode, selectionPageOnly, selectionRowMode) -->
      <label>Total</label>
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-5">Discount</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-5">Net Total</label>
      <!-- TODO(widget): p:inputText bound to netTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mt-5">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <label class="mt-5">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label class="mt-5">Payment Details</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" />
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;supplierPaymentController.calTotalBySelectedBillTems()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;supplierPaymentController.calTotalBySelectedBillTems()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;supplierPaymentController.calTotalBySelectedBillTems()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;supplierPaymentController.calTotalBySelectedBillTems()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;supplierPaymentController.calTotalBySelectedBillTems()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;supplierPaymentController.changeNetValueListener(b)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to b.netValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;supplierPaymentController.calculateTotalBySelectedBillItems&#125; process=txtDiscount update=:#&#123;p:resolveFirstComponentWithId(&#39;panelPayments&#39;,view).clientId&#125;) bound to supplierPaymentController.current.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class BillDealorAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/bill_dealor_all.xhtml@18982)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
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

  protected settlePaymentsOfSelectedSupplierBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: supplierPaymentController.settlePaymentsOfSelectedSupplierBills
    // business logic not yet extracted for settlePaymentsOfSelectedSupplierBills — see eir::uir's module docs
    console.warn("settlePaymentsOfSelectedSupplierBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: supplierPaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillInstitutionBillsToSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: supplierPaymentController.fillInstitutionBillsToSettle
    // business logic not yet extracted for fillInstitutionBillsToSettle — see eir::uir's module docs
    console.warn("fillInstitutionBillsToSettle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
