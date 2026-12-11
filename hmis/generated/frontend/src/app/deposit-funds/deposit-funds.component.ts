import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BankAccountControllerApi } from '../api/bank-account-controller.api';

@Component({
  selector: 'app-deposit-funds',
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
      <button type="button" (click)="addPaymentToFundDepositBill()" [disabled]="submitting()">Add Cash</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" class="w-100" placeholder="Reference Number" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: table_attributes_unsupported (column:class) -->
      <button type="button" (click)="settleFundDepositBill()" [disabled]="submitting()">Deposit</button>
      <!-- TODO(widget): p:autoComplete bound to depositCashBook not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankAccount" type="text" autocomplete="off" [value]="label_bankAccount()" (input)="suggest_bankAccount($any($event.target).value)" (blur)="blur_bankAccount()" />
      <ul role="listbox" [hidden]="suggestions_bankAccount().length === 0">@for (suggestion of suggestions_bankAccount(); track suggestion['value']) {<li role="option" (mousedown)="pick_bankAccount(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to bankAccount not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100 text-end" readonly />
      <!-- TODO(p:commandButton class=ui-button-success float-end event=action process=btnAddCash txtCashRefNo txtCashValue update=tblPayments txtTotalDepositValue txtCashRefNo txtCashValue) bound to financialTransactionController.addPaymentToFundDepositBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=tblPayments txtTotalDepositValue) bound to financialTransactionController.removeNonCashPaymentFromDepositBill: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class DepositFundsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    chequeRefNo: [''],
    paidValue: [0],
    bankAccount: [''],
    comments: [''],
    netTotal: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly bankAccountControllerApi: BankAccountControllerApi,
  ) {}

  protected addPaymentToFundDepositBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.addPaymentToFundDepositBill
    // business logic not yet extracted for addPaymentToFundDepositBill — see eir::uir's module docs
    console.warn("addPaymentToFundDepositBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleFundDepositBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.settleFundDepositBill
    // business logic not yet extracted for settleFundDepositBill — see eir::uir's module docs
    console.warn("settleFundDepositBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/deposit_funds.xhtml)
    this.submitting.set(false);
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
