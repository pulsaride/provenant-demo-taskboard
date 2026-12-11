import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerFundTransferDenominationTransactionsView } from '../api/models';

@Component({
  selector: 'app-fund-transfer-bill',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedFundTransferRequest.fromWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedFundTransferRequest.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.toWebUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to toWebUser not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <label for="comments" class="fw-medium mb-1 d-block">Comments</label>
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <button type="button" (click)="settleFundTransferBill()" [disabled]="submitting()">Transfer Float Out</button>
      <label for="paidValue" class="fw-medium mb-1 d-block">Cash Amount</label>
      <input id="paidValue" type="text" formControlName="paidValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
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
      <button type="button" class="ui-button-info w-100" (click)="calculateFundTransferDenominationTotal()" [disabled]="submitting()">Use Denomination Total <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to fundTransferDenominationTotal not emitted: widget_not_proven -->
      <button type="button" class="ui-button-success w-100" (click)="addPaymentToFundTransferBill()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQtyTransfer update=txtDenoValTransfer :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotalTransfer&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQtyTransfer update=txtDenoValTransfer :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotalTransfer&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this tblDenoTransfer update=txtValue :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotalTransfer&#39;,view).clientId&#125;) bound to financialTransactionController.calculateFundTransferDenominationTotal: ajax_process_target_unresolved:tblDenoTransfer -->
      <!-- TODO(p:commandButton event=action process=btnAdd txtValue update=tblPayments totals :growl) bound to financialTransactionController.addPaymentToFundTransferBill: ajax_process_target_unresolved:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_process_target_unresolved:tblPayments -->
    </form>
  `,
})
export class FundTransferBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fundTransferDenominationTotal: number } = { fundTransferDenominationTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paidValue: [0],
  });


  protected financialTransactionController: { fundTransferDenominationTotal: number | null; fundTransferDenominationTransactions: FinancialTransactionControllerFundTransferDenominationTransactionsView[] } = { fundTransferDenominationTotal: null, fundTransferDenominationTransactions: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/fund_transfer_bill.xhtml)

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

  protected settleFundTransferBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleFundTransferBill
    // business logic not yet extracted for settleFundTransferBill — see eir::uir's module docs
    console.warn("settleFundTransferBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_transfer_bill.xhtml)
    this.submitting.set(false);
  }

  protected calculateFundTransferDenominationTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:tblDenoTransfer: financialTransactionController.calculateFundTransferDenominationTotal
    // business logic not yet extracted for calculateFundTransferDenominationTotal — see eir::uir's module docs
    console.warn("calculateFundTransferDenominationTotal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPaymentToFundTransferBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAdd: financialTransactionController.addPaymentToFundTransferBill
    // business logic not yet extracted for addPaymentToFundTransferBill — see eir::uir's module docs
    console.warn("addPaymentToFundTransferBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
