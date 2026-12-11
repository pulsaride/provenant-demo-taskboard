import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-fund-transfer-my-requests',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillMyFundTransferRequests()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to myFloatRequestsFromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to myFloatRequestsToDate not emitted: widget_type_unproven (showTime) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.myFundTransferRequestsOut not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-primary event=action update=tblMyRequests) bound to financialTransactionController.fillMyFundTransferRequests: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FundTransferMyRequestsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { myFloatRequestsFromDate: string | null; myFloatRequestsToDate: string | null } = { myFloatRequestsFromDate: null, myFloatRequestsToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method cancelFloatTransferRequest(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/fund_transfer_my_requests.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getMyFloatRequestsFromDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatRequestsFromDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatRequestsFromDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatRequestsFromDate', error); },
    });
    this.financialTransactionControllerApi.getMyFloatRequestsToDate().subscribe({
      next: (value) => { this.financialTransactionController.myFloatRequestsToDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.myFloatRequestsToDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.myFloatRequestsToDate', error); },
    });
  }

  protected fillMyFundTransferRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:myFloatRequestsFromDate:widget_type_unproven: financialTransactionController.fillMyFundTransferRequests
    // business logic not yet extracted for fillMyFundTransferRequests — see eir::uir's module docs
    console.warn("fillMyFundTransferRequests: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
