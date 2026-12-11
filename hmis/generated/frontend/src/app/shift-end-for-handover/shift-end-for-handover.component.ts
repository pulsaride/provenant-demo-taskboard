import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-end-for-handover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleShiftEnd()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" />
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.deptId }}</span>
      <button type="submit" [disabled]="submitting()">End the Current Shift</button>
      <span>{{ displayValues.cashValue }}</span>
      <span>{{ displayValues.cardValue }}</span>
      <span>{{ displayValues.multiplePaymentMethodsValue }}</span>
      <span>{{ displayValues.creditValue }}</span>
      <span>{{ displayValues.staffWelfareValue }}</span>
      <span>{{ displayValues.staffValue }}</span>
      <span>{{ displayValues.voucherValue }}</span>
      <span>{{ displayValues.iouValue }}</span>
      <span>{{ displayValues.chequeValue }}</span>
      <span>{{ displayValues.slipValue }}</span>
      <span>{{ displayValues.ewalletValue }}</span>
      <span>{{ displayValues.patientDepositValue }}</span>
      <span>{{ displayValues.patientPointsValue }}</span>
      <span>{{ displayValues.onlineSettlementValue }}</span>
      <span>{{ displayValues.floatInTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.bundles not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <!-- TODO(widget): f:setPropertyActionListener bound to totalCashFund not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.calculateTotalCashDenomination()&#125; process=txtDenoQty update=txtDenoVal :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mt-2 ui-button-info event=action process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;txtCashValue&#39;,view).clientId&#125;) bound to offset:45885: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ShiftEndForHandoverComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; id: number; deptId: string; cashValue: number; cardValue: number; multiplePaymentMethodsValue: number; creditValue: number; staffWelfareValue: number; staffValue: number; voucherValue: number; iouValue: number; chequeValue: number; slipValue: number; ewalletValue: number; patientDepositValue: number; patientPointsValue: number; onlineSettlementValue: number; floatInTotal: number } = { nameWithTitle: '', createdAt: '', id: 0, deptId: '', cashValue: 0, cardValue: 0, multiplePaymentMethodsValue: 0, creditValue: 0, staffWelfareValue: 0, staffValue: 0, voucherValue: 0, iouValue: 0, chequeValue: 0, slipValue: 0, ewalletValue: 0, patientDepositValue: 0, patientPointsValue: 0, onlineSettlementValue: 0, floatInTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  protected financialTransactionController: { totalCashFund: number | null } = { totalCashFund: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/shift_end_for_handover.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getTotalCashFund().subscribe({
      next: (value) => { this.financialTransactionController.totalCashFund = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.totalCashFund', error); },
    });
  }

  protected settleShiftEnd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleShiftEnd
    // business logic not yet extracted for settleShiftEnd — see eir::uir's module docs
    console.warn("settleShiftEnd: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/shift_end_for_handover.xhtml)
    this.submitting.set(false);
  }
}
