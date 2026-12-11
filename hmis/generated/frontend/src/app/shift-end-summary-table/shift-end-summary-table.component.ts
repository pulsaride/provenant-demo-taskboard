import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-shift-end-summary-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <button type="button" (click)="settleShiftEndFundBill()" [disabled]="submitting()">Close Start Fund Bill</button>
      <label>Staff</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Start</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Start Bill ID</label>
      <span>{{ displayValues.id }}</span>
      <label>Total Value</label>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCash()" [disabled]="submitting()">Cash</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCard()" [disabled]="submitting()">Card</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Voucher</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Other</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.paymentsFromShiftSratToNow not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ShiftEndSummaryTableComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; id: number } = { nameWithTitle: '', createdAt: '', id: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected settleShiftEndFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleShiftEndFundBill
    // business logic not yet extracted for settleShiftEndFundBill — see eir::uir's module docs
    console.warn("settleShiftEndFundBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/shift_end_summary_table.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/shift_end_summary_table.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/shift_end_summary_table.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/shift_end_summary_table.xhtml)
    this.submitting.set(false);
  }
}
