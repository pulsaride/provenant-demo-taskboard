import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerFundTransferDenominationTransactionsView } from '../api/models';

@Component({
  selector: 'app-fund-transfer-receive-bill',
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
      <button type="button" (click)="navigateToReceiveFundTransferBillsForMe()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.referenceBill.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.referenceBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.referenceBill.absoluteNetTotalTransient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <table>
        <thead>
          <tr>
            <th>Denomination</th>
            <th>Quantity</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          @for (deno of financialTransactionController.fundTransferDenominationTransactions; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to financialTransactionController.fundTransferDenominationTransactions not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): p:inputText bound to denominationQty not emitted: converter_number_unsupported (child:f:convertNumber, child:f:validateLongRange) -->
              </td>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
            </tr>
          }
          @if ((financialTransactionController.fundTransferDenominationTransactions ?? []).length === 0) {
            <tr>
              <td colspan="3">No denominations configured</td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.fundTransferDenominationTotal }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" placeholder="Please provide comments for receiving this float transfer..." rows="3"></textarea>
      <button type="button" (click)="settleFundTransferReceiveBill()" [disabled]="submitting()">Receive Float </button>
      <!-- TODO(p:ajax event=keyup listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQtyReceive update=txtDenoValReceive :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotalReceive&#39;,view).clientId&#125;) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQtyReceive update=txtDenoValReceive :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotalReceive&#39;,view).clientId&#125;) bound to deno.denominationQty: ajax_owner_not_emitted -->
    </form>
  `,
})
export class FundTransferReceiveBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fundTransferDenominationTotal: number } = { fundTransferDenominationTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  protected financialTransactionController: { fundTransferDenominationTotal: number | null; fundTransferDenominationTransactions: FinancialTransactionControllerFundTransferDenominationTransactionsView[] } = { fundTransferDenominationTotal: null, fundTransferDenominationTransactions: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFundTransferDenominationTotal().subscribe({
      next: (value) => { this.financialTransactionController.fundTransferDenominationTotal = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.fundTransferDenominationTotal', error); },
    });
    this.financialTransactionControllerApi.getFundTransferDenominationTransactions().subscribe({
      next: (value) => { this.financialTransactionController.fundTransferDenominationTransactions = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.fundTransferDenominationTransactions', error); },
    });
  }

  protected navigateToReceiveFundTransferBillsForMe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToReceiveFundTransferBillsForMe
    // business logic not yet extracted for navigateToReceiveFundTransferBillsForMe — see eir::uir's module docs
    console.warn("navigateToReceiveFundTransferBillsForMe: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /fund-transfer-bills-for-me-to-receive; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/cashier/fund_transfer_receive_bill.xhtml)
    this.submitting.set(false);
  }

  protected settleFundTransferReceiveBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleFundTransferReceiveBill
    // business logic not yet extracted for settleFundTransferReceiveBill — see eir::uir's module docs
    console.warn("settleFundTransferReceiveBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_transfer_receive_bill.xhtml)
    this.submitting.set(false);
  }
}
