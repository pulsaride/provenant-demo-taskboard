import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-credit-compnay-bill-payment-inward',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <button type="button" (click)="settleCreditForInwardCreditCompanyPaymentBills()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label>Credit Company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Type company name" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <label>From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardCCFromDate" type="text" formControlName="inwardCCFromDate" />
      <!-- TODO(widget-attributes): attributes bound to inwardCCFromDate not reproduced: inputStyleClass, pattern -->
      <label>To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardCCToDate" type="text" formControlName="inwardCCToDate" />
      <!-- TODO(widget-attributes): attributes bound to inwardCCToDate not reproduced: inputStyleClass, pattern -->
      <button type="button" (click)="selectInstitutionListenerInwardCC()" [disabled]="submitting()">Load Bills</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <!-- TODO(widget): p:dataTable bound to cashRecieveBillController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" routerLink="/inpatient-credit-company-bill-cancel">inpatient-credit-company-bill-cancel</button>
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this acCompany calFrom calTo update=items tot growl) bound to cashRecieveBillController.selectInstitutionListenerInwardCC: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CreditCompnayBillPaymentInwardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    creditCompany: [''],
    inwardCCFromDate: [null as string | null],
    inwardCCToDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected cashRecieveBillController: { inwardCCFromDate: string | null; inwardCCToDate: string | null; comment: string | null } = { inwardCCFromDate: null, inwardCCToDate: null, comment: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.cashRecieveBillControllerApi.getInwardCCFromDate().subscribe({
      next: (value) => { this.cashRecieveBillController.inwardCCFromDate = value; if (value != null) { this.form.patchValue({ inwardCCFromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.inwardCCFromDate', error); },
    });
    this.cashRecieveBillControllerApi.getInwardCCToDate().subscribe({
      next: (value) => { this.cashRecieveBillController.inwardCCToDate = value; if (value != null) { this.form.patchValue({ inwardCCToDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.inwardCCToDate', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.cashRecieveBillControllerApi.getComment().subscribe({
      next: (value) => { this.cashRecieveBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.comment', error); },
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

  protected settleCreditForInwardCreditCompanyPaymentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: cashRecieveBillController.settleCreditForInwardCreditCompanyPaymentBills
    // business logic not yet extracted for settleCreditForInwardCreditCompanyPaymentBills — see eir::uir's module docs
    console.warn("settleCreditForInwardCreditCompanyPaymentBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/credit/credit_compnay_bill_payment_inward.xhtml)
    this.submitting.set(false);
  }

  protected selectInstitutionListenerInwardCC(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: cashRecieveBillController.selectInstitutionListenerInwardCC
    // business logic not yet extracted for selectInstitutionListenerInwardCC — see eir::uir's module docs
    console.warn("selectInstitutionListenerInwardCC: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
