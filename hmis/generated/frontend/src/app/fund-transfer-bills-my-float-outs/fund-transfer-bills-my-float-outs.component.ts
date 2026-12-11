import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-bills-my-float-outs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillMyFundTransferBillsOut()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to myFloatOutsFromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to myFloatOutsToDate not emitted: widget_type_unproven (showTime) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.myFundTransferBillsOut not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-primary event=action update=tblMyFloatOuts) bound to financialTransactionController.fillMyFundTransferBillsOut: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FundTransferBillsMyFloatOutsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { myFloatOutsFromDate: string | null; myFloatOutsToDate: string | null } = { myFloatOutsFromDate: null, myFloatOutsToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToFundTransferBillCancel(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/fund_transfer_bills_my_float_outs.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewFundTransferBill(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/fund_transfer_bills_my_float_outs.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getMyFloatOutsFromDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatOutsFromDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatOutsFromDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatOutsFromDate', error); },
    });
    this.financialTransactionControllerApi.getMyFloatOutsToDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatOutsToDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatOutsToDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatOutsToDate', error); },
    });
  }

  protected fillMyFundTransferBillsOut(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:myFloatOutsFromDate:widget_type_unproven: financialTransactionController.fillMyFundTransferBillsOut
    // business logic not yet extracted for fillMyFundTransferBillsOut — see eir::uir's module docs
    console.warn("fillMyFundTransferBillsOut: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
