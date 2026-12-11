import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-shift-end-summery-bill-of-selected-user',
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
      <button type="button" (click)="navigateToCashierReport()" [disabled]="submitting()">To View Shift Report</button>
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.nonClosedShiftStartFundBill.referenceBill.createdAt not emitted: endpoint_not_available -->
      <button type="button" (click)="selectCashierSummaryBreakdownFromShiftClosingForCashAdmin()" [disabled]="submitting()">selectCashierSummaryBreakdownFromShiftClosingForCashAdmin</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectRefundedCashDetails()" [disabled]="submitting()">selectRefundedCashDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetCashTotalDetails()" [disabled]="submitting()">selectNetCashTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetCashTotalDetails()" [disabled]="submitting()">selectNetCashTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectCollectedCreditCardDetails()" [disabled]="submitting()">selectCollectedCreditCardDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectRefundedCreditCardDetails()" [disabled]="submitting()">selectRefundedCreditCardDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetCreditCardTotalDetails()" [disabled]="submitting()">selectNetCreditCardTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectCollectedVoucherDetails()" [disabled]="submitting()">selectCollectedVoucherDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectRefundedVoucherDetails()" [disabled]="submitting()">selectRefundedVoucherDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetVoucherTotalDetails()" [disabled]="submitting()">selectNetVoucherTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectCollectedOtherNonCreditDetails()" [disabled]="submitting()">selectCollectedOtherNonCreditDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectRefundedOtherNonCreditDetails()" [disabled]="submitting()">selectRefundedOtherNonCreditDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetOtherNonCreditTotalDetails()" [disabled]="submitting()">selectNetOtherNonCreditTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectShiftStartFundsDetails()" [disabled]="submitting()">selectShiftStartFundsDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectFloatReceivedDetails()" [disabled]="submitting()">selectFloatReceivedDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectFloatHandoverDetails()" [disabled]="submitting()">selectFloatHandoverDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetFloatDetails()" [disabled]="submitting()">selectNetFloatDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectBankWithdrawalsDetails()" [disabled]="submitting()">selectBankWithdrawalsDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectBankDepositsDetails()" [disabled]="submitting()">selectBankDepositsDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectNetBankTransactionDetails()" [disabled]="submitting()">selectNetBankTransactionDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectTotalDetails()" [disabled]="submitting()">selectTotalDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="selectShortExcessDetails()" [disabled]="submitting()">selectShortExcessDetails</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.paymentsSelected not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
    </form>
  `,
})
export class ShiftEndSummeryBillOfSelectedUserComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected navigateToCashierReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierReport
    // business logic not yet extracted for navigateToCashierReport — see eir::uir's module docs
    console.warn("navigateToCashierReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /shift-end-report-bill-of-selected-user; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/shift_end_summery_bill_of_selected_user.xhtml)
    this.submitting.set(false);
  }

  protected selectCashierSummaryBreakdownFromShiftClosingForCashAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectCashierSummaryBreakdownFromShiftClosingForCashAdmin
    // business logic not yet extracted for selectCashierSummaryBreakdownFromShiftClosingForCashAdmin — see eir::uir's module docs
    console.warn("selectCashierSummaryBreakdownFromShiftClosingForCashAdmin: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectRefundedCashDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectRefundedCashDetails
    // business logic not yet extracted for selectRefundedCashDetails — see eir::uir's module docs
    console.warn("selectRefundedCashDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetCashTotalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetCashTotalDetails
    // business logic not yet extracted for selectNetCashTotalDetails — see eir::uir's module docs
    console.warn("selectNetCashTotalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectCollectedCreditCardDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectCollectedCreditCardDetails
    // business logic not yet extracted for selectCollectedCreditCardDetails — see eir::uir's module docs
    console.warn("selectCollectedCreditCardDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectRefundedCreditCardDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectRefundedCreditCardDetails
    // business logic not yet extracted for selectRefundedCreditCardDetails — see eir::uir's module docs
    console.warn("selectRefundedCreditCardDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetCreditCardTotalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetCreditCardTotalDetails
    // business logic not yet extracted for selectNetCreditCardTotalDetails — see eir::uir's module docs
    console.warn("selectNetCreditCardTotalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectCollectedVoucherDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectCollectedVoucherDetails
    // business logic not yet extracted for selectCollectedVoucherDetails — see eir::uir's module docs
    console.warn("selectCollectedVoucherDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectRefundedVoucherDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectRefundedVoucherDetails
    // business logic not yet extracted for selectRefundedVoucherDetails — see eir::uir's module docs
    console.warn("selectRefundedVoucherDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetVoucherTotalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetVoucherTotalDetails
    // business logic not yet extracted for selectNetVoucherTotalDetails — see eir::uir's module docs
    console.warn("selectNetVoucherTotalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectCollectedOtherNonCreditDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectCollectedOtherNonCreditDetails
    // business logic not yet extracted for selectCollectedOtherNonCreditDetails — see eir::uir's module docs
    console.warn("selectCollectedOtherNonCreditDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectRefundedOtherNonCreditDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectRefundedOtherNonCreditDetails
    // business logic not yet extracted for selectRefundedOtherNonCreditDetails — see eir::uir's module docs
    console.warn("selectRefundedOtherNonCreditDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetOtherNonCreditTotalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetOtherNonCreditTotalDetails
    // business logic not yet extracted for selectNetOtherNonCreditTotalDetails — see eir::uir's module docs
    console.warn("selectNetOtherNonCreditTotalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectShiftStartFundsDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectShiftStartFundsDetails
    // business logic not yet extracted for selectShiftStartFundsDetails — see eir::uir's module docs
    console.warn("selectShiftStartFundsDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectFloatReceivedDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectFloatReceivedDetails
    // business logic not yet extracted for selectFloatReceivedDetails — see eir::uir's module docs
    console.warn("selectFloatReceivedDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectFloatHandoverDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectFloatHandoverDetails
    // business logic not yet extracted for selectFloatHandoverDetails — see eir::uir's module docs
    console.warn("selectFloatHandoverDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetFloatDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetFloatDetails
    // business logic not yet extracted for selectNetFloatDetails — see eir::uir's module docs
    console.warn("selectNetFloatDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectBankWithdrawalsDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectBankWithdrawalsDetails
    // business logic not yet extracted for selectBankWithdrawalsDetails — see eir::uir's module docs
    console.warn("selectBankWithdrawalsDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectBankDepositsDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectBankDepositsDetails
    // business logic not yet extracted for selectBankDepositsDetails — see eir::uir's module docs
    console.warn("selectBankDepositsDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectNetBankTransactionDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectNetBankTransactionDetails
    // business logic not yet extracted for selectNetBankTransactionDetails — see eir::uir's module docs
    console.warn("selectNetBankTransactionDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectTotalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectTotalDetails
    // business logic not yet extracted for selectTotalDetails — see eir::uir's module docs
    console.warn("selectTotalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectShortExcessDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.selectShortExcessDetails
    // business logic not yet extracted for selectShortExcessDetails — see eir::uir's module docs
    console.warn("selectShortExcessDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
