import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BankAccountControllerApi } from '../api/bank-account-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-fund-withdrawal-bill',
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
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <label class="mt-2">Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-3" />
      <button type="button" (click)="addPaymentToWithdrawalFundBill()" [disabled]="submitting()">Add </button>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <button type="button" (click)="settleWithdrawalFundBill()" [disabled]="submitting()">Withdraw</button>
      <!-- TODO(widget): p:autoComplete bound to withdrawalCashBook not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankAccount" type="text" autocomplete="off" [value]="label_bankAccount()" (input)="suggest_bankAccount($any($event.target).value)" (blur)="blur_bankAccount()" />
      <ul role="listbox" [hidden]="suggestions_bankAccount().length === 0">@for (suggestion of suggestions_bankAccount(); track suggestion['value']) {<li role="option" (mousedown)="pick_bankAccount(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to bankAccount not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100 text-end" readonly />
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd cmdPayment paymentDetails update=tblPayments totals cmdPayment paymentDetails txtTotalWithdrawalValue) bound to financialTransactionController.addPaymentToWithdrawalFundBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtTotalWithdrawalValue&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FundWithdrawalBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeDate: [null as string | null],
    bankAccount: [''],
    comments: [''],
    netTotal: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly bankAccountControllerApi: BankAccountControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected addPaymentToWithdrawalFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: financialTransactionController.addPaymentToWithdrawalFundBill
    // business logic not yet extracted for addPaymentToWithdrawalFundBill — see eir::uir's module docs
    console.warn("addPaymentToWithdrawalFundBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleWithdrawalFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: financialTransactionController.settleWithdrawalFundBill
    // business logic not yet extracted for settleWithdrawalFundBill — see eir::uir's module docs
    console.warn("settleWithdrawalFundBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_withdrawal_bill.xhtml)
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

  protected readonly suggestions_bankAccount = signal<readonly Record<string, string>[]>([]);
  protected readonly label_bankAccount = signal<string>('');

  protected suggest_bankAccount(text: string): void {
    this.label_bankAccount.set(text);
    this.form.get('bankAccount')?.setValue('');
    if (text.length < 1) {
      this.suggestions_bankAccount.set([]);
      return;
    }
    this.bankAccountControllerApi.getCompleteBankAccount({ query: text }).subscribe({
      next: (list) => this.suggestions_bankAccount.set(list ?? []),
      error: (error: unknown) => console.error('completeBankAccount', error),
    });
  }

  protected pick_bankAccount(suggestion: Record<string, string>): void {
    this.label_bankAccount.set(suggestion['label']);
    this.form.get('bankAccount')?.setValue(suggestion['value']);
    this.suggestions_bankAccount.set([]);
  }

  protected blur_bankAccount(): void {
    this.suggestions_bankAccount.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('bankAccount')?.value === '') {
      this.label_bankAccount.set('');
    }
  }
}
