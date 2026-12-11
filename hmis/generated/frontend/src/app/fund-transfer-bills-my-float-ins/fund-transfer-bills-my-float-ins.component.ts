import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-bills-my-float-ins',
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
      <!-- TODO(widget): p:datePicker bound to myFloatInsFromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to myFloatInsToDate not emitted: widget_type_unproven (showTime) -->
      <button type="button" class="ui-button-primary" (click)="fillMyFundTransferBillsIn()" [disabled]="submitting()">Search</button>
      <button type="button" class="ui-button-secondary" (click)="navigateBackToMyFloatIns()" [disabled]="submitting()">Pending Transfers</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.myFundTransferBillsIn not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action update=tblMyFloatIns) bound to financialTransactionController.fillMyFundTransferBillsIn: ajax_owner_not_emitted -->
    </form>
  `,
})
export class FundTransferBillsMyFloatInsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { myFloatInsFromDate: string | null; myFloatInsToDate: string | null } = { myFloatInsFromDate: null, myFloatInsToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewFundTransferBill(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/fund_transfer_bills_my_float_ins.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getMyFloatInsFromDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatInsFromDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatInsFromDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatInsFromDate', error); },
    });
    this.financialTransactionControllerApi.getMyFloatInsToDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatInsToDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatInsToDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatInsToDate', error); },
    });
  }

  protected fillMyFundTransferBillsIn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:myFloatInsFromDate:widget_type_unproven: financialTransactionController.fillMyFundTransferBillsIn
    // business logic not yet extracted for fillMyFundTransferBillsIn — see eir::uir's module docs
    console.warn("fillMyFundTransferBillsIn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateBackToMyFloatIns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: financialTransactionController.navigateBackToMyFloatIns
    // business logic not yet extracted for navigateBackToMyFloatIns — see eir::uir's module docs
    console.warn("navigateBackToMyFloatIns: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /fund-transfer-bills-for-me-to-receive; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/fund_transfer_bills_my_float_ins.xhtml)
    this.submitting.set(false);
  }
}
