import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerFundTransferDenominationTransactionsView } from '../api/models';

@Component({
  selector: 'app-fund-transfer-request-bill',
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
      <!-- TODO(widget): p:autoComplete bound to toWebUser not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="mx-2 text-end" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="mx-2 w-100"></textarea>
      <button type="button" (click)="settleFloatTransferRequest()" [disabled]="submitting()">Submit Request</button>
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
                  {{ deno.denomination?.displayName }}
              </td>
              <td>
      <!-- TODO(widget): p:inputText bound to denominationQty not emitted: converter_number_unsupported (child:f:convertNumber, child:f:validateLongRange) -->
              </td>
              <td>
                  <!-- TODO(ui_text): text_expression_not_carried -->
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
      <button type="button" class="ui-button-info" (click)="calculateFundTransferDenominationTotal()" [disabled]="submitting()">Use Denomination Total <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to fundTransferDenominationTotal not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQty update=txtDenoVal :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotal&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.calculateFundTransferDenominationTotal()&#125; process=txtDenoQty update=txtDenoVal :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotal&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this tblDenoRequest update=:#&#123;p:resolveFirstComponentWithId(&#39;txtAmount&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtDenoTotal&#39;,view).clientId&#125;) bound to financialTransactionController.calculateFundTransferDenominationTotal: ajax_process_target_unresolved:tblDenoRequest -->
    </form>
  `,
})
export class FundTransferRequestBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fundTransferDenominationTotal: number } = { fundTransferDenominationTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    netTotal: [0],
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

  protected settleFloatTransferRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleFloatTransferRequest
    // business logic not yet extracted for settleFloatTransferRequest — see eir::uir's module docs
    console.warn("settleFloatTransferRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/fund_transfer_request_bill.xhtml)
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
}
