import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-initial-fund-bill',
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
      <button type="button" (click)="settleInitialFundBill()" [disabled]="submitting()">Start Shift </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" />
      <span>{{ displayValues.nameWithTitle }}</span>
      <button type="button" (click)="addPaymentToInitialFundBill()" [disabled]="submitting()">Add</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeDate" type="text" formControlName="chequeDate" (change)="ajax_chequeDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: class, pattern -->
      <!-- TODO(widget): p:inputText bound to paidValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(widget): f:setPropertyActionListener bound to totalCashFund not emitted: widget_not_proven -->
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd cmdPayment paymentDetails update=tblPayments totals cmdPayment paymentDetails ) bound to financialTransactionController.addPaymentToInitialFundBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails ) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.calculateTotalCashDenomination()&#125; process=txtDenoQty update=txtDenoVal :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mt-2 ui-button-info event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashValue&#39;,view).clientId&#125;) bound to offset:12609: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InitialFundBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; total: number } = { nameWithTitle: '', total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeDate: [null as string | null],
  });


  protected financialTransactionController: { totalCashFund: number | null } = { totalCashFund: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getTotalCashFund().subscribe({
      next: (value) => { this.financialTransactionController.totalCashFund = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.totalCashFund', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected settleInitialFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleInitialFundBill
    // business logic not yet extracted for settleInitialFundBill — see eir::uir's module docs
    console.warn("settleInitialFundBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/initial_fund_bill.xhtml)
    this.submitting.set(false);
  }

  protected addPaymentToInitialFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.addPaymentToInitialFundBill
    // business logic not yet extracted for addPaymentToInitialFundBill — see eir::uir's module docs
    console.warn("addPaymentToInitialFundBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paidValue_valueChange(): void {
    if (this.form.controls['paidValue'].invalid) {
      this.form.controls['paidValue'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeRefNo_valueChange(): void {
    if (this.form.controls['chequeRefNo'].invalid) {
      this.form.controls['chequeRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeDate_valueChange(): void {
    if (this.form.controls['chequeDate'].invalid) {
      this.form.controls['chequeDate'].markAsTouched();
      return;
    }
  }
}
