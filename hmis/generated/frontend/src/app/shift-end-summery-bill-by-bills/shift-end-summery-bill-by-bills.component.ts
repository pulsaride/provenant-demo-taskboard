import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-shift-end-summery-bill-by-bills',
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
      <button type="button" (click)="settleShiftEndFundBill()" [disabled]="submitting()">Close Start Fund Bill</button>
      <label>Staff</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Start</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Start Bill ID</label>
      <span>{{ displayValues.id }}</span>
      <label>Total Value</label>
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCash()" [disabled]="submitting()">Cash</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCard()" [disabled]="submitting()">Card</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Voucher</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Other</button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.netTotal not emitted: endpoint_not_available -->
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
      <input id="chequeRefNo" type="text" formControlName="chequeRefNo" (change)="ajax_chequeRefNo_valueChange()" />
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
      <!-- TODO(widget-attributes): attributes bound to chequeDate not reproduced: pattern -->
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" (change)="ajax_paidValue_valueChange()" class="mx-2" />
      <button type="button" (click)="addPaymentToShiftEndFundBill()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmdPayment update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd cmdPayment paymentDetails update=tblPayments totals cmdPayment paymentDetails tblShiftEndPayments) bound to financialTransactionController.addPaymentToShiftEndFundBill: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ShiftEndSummeryBillByBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; id: number; netTotal: number } = { nameWithTitle: '', createdAt: '', id: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidValue: [0],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeDate: [null as string | null],
  });


  constructor(
    private readonly fb: FormBuilder,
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

  protected settleShiftEndFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleShiftEndFundBill
    // business logic not yet extracted for settleShiftEndFundBill — see eir::uir's module docs
    console.warn("settleShiftEndFundBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/shift_end_summery_bill_by_bills.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCash
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCash — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCash: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/shift_end_summery_bill_by_bills.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCard
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCard — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCard: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/shift_end_summery_bill_by_bills.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/shift_end_summery_bill_by_bills.xhtml)
    this.submitting.set(false);
  }

  protected addPaymentToShiftEndFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.addPaymentToShiftEndFundBill
    // business logic not yet extracted for addPaymentToShiftEndFundBill — see eir::uir's module docs
    console.warn("addPaymentToShiftEndFundBill: business logic not yet extracted — see eir::uir's module docs");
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
