import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-expense-bill',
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
      <button type="button" (click)="settleExpensesBill()" [disabled]="submitting()">Settle Expense </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" />
      <button type="button" (click)="addPaymentToExpenseBill()" [disabled]="submitting()">Add</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsForIncomeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="m-1" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="m-1" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: autocomplete, onfocus -->
      <label class="m-1">Bank</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label class="ms-5 m-1">Card Last 4 Digits</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCardRefNo" type="text" formControlName="creditCardRefNo" (change)="ajax_creditCardRefNo_valueChange()" class="m-1" />
      <!-- TODO(widget-attributes): attributes bound to creditCardRefNo not reproduced: autocomplete -->
      <label class="m-1">Bank</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label class="ms-5 m-1">Cheque No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" class="m-1" />
      <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
      <label class="ms-5 m-1">Cheque Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeDate" type="text" formControlName="chequeDate" (change)="ajax_chequeDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: class, pattern -->
      <label class="m-1">Bank</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <option [ngValue]="null">Select Bank</option>
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label class="ms-5 m-1">Slip Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentDate" type="text" formControlName="paymentDate" (change)="ajax_paymentDate_valueChange()" />
      <!-- TODO(widget-attributes): attributes bound to paymentDate not reproduced: class, pattern -->
      <div class="ui-messages ui-widget" aria-live="polite">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ExpenseBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForIncomeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCardRefNo: [''],
    chequeRefNo: [''],
    chequeDate: [null as string | null],
    paymentDate: [null as string | null],
  });


  protected enumController: { paymentMethodsForIncome: Record<string, string>[] } = { paymentMethodsForIncome: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsForIncome().subscribe({
      next: (value) => { this.enumController.paymentMethodsForIncome = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIncome', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIncome().subscribe({
      next: (value) => { this.paymentMethodsForIncomeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIncome items', error); },
    });
  }

  protected settleExpensesBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: financialTransactionController.settleExpensesBill
    // business logic not yet extracted for settleExpensesBill — see eir::uir's module docs
    console.warn("settleExpensesBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/expense_bill.xhtml)
    this.submitting.set(false);
  }

  protected addPaymentToExpenseBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: financialTransactionController.addPaymentToExpenseBill
    // business logic not yet extracted for addPaymentToExpenseBill — see eir::uir's module docs
    console.warn("addPaymentToExpenseBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paidValue_valueChange(): void {
    if (this.form.controls['paidValue'].invalid) {
      this.form.controls['paidValue'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_creditCardRefNo_valueChange(): void {
    if (this.form.controls['creditCardRefNo'].invalid) {
      this.form.controls['creditCardRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange_2(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeRefNo_valueChange(): void {
    if (this.form.controls['chequeRefNo'].invalid) {
      this.form.controls['chequeRefNo'].markAsTouched();
      return;
    }
  }

  protected ajax_chequeDate_valueChange(): void {
    if (this.form.controls['chequeDate'].invalid) {
      this.form.controls['chequeDate'].markAsTouched();
      return;
    }
  }

  protected ajax_bank_valueChange_3(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_paymentDate_valueChange(): void {
    if (this.form.controls['paymentDate'].invalid) {
      this.form.controls['paymentDate'].markAsTouched();
      return;
    }
  }
}
