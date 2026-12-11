import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerLoggedUserDrawerView } from '../api/models';

@Component({
  selector: 'app-my-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.cashInHandValue }}</span>
      <span>{{ displayValues.cardInHandValue }}</span>
      <span>{{ displayValues.staffInHandValue }}</span>
      <span>{{ displayValues.multiplePaymentMethodsInHandValue }}</span>
      <span>{{ displayValues.creditInHandValue }}</span>
      <span>{{ displayValues.staffWelfareInHandValue }}</span>
      <span>{{ displayValues.voucherInHandValue }}</span>
      <span>{{ displayValues.iouInHandValue }}</span>
      <span>{{ displayValues.agentInHandValue }}</span>
      <span>{{ displayValues.chequeInHandValue }}</span>
      <span>{{ displayValues.slipInHandValue }}</span>
      <span>{{ displayValues.ewalletInHandValue }}</span>
      <span>{{ displayValues.patientDepositInHandValue }}</span>
      <span>{{ displayValues.patientPointsInHandValue }}</span>
      <span>{{ displayValues.onlineSettlementInHandValue }}</span>
      <span>{{ displayValues.noneInHandValue }}</span>
      <span>{{ displayValues.youOweMeInHandValue }}</span>
      <span>{{ displayValues.totalInHand }}</span>
    </form>
  `,
})
export class MyDrawerComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; cashInHandValue: number; cardInHandValue: number; staffInHandValue: number; multiplePaymentMethodsInHandValue: number; creditInHandValue: number; staffWelfareInHandValue: number; voucherInHandValue: number; iouInHandValue: number; agentInHandValue: number; chequeInHandValue: number; slipInHandValue: number; ewalletInHandValue: number; patientDepositInHandValue: number; patientPointsInHandValue: number; onlineSettlementInHandValue: number; noneInHandValue: number; youOweMeInHandValue: number; totalInHand: number } = { name: '', nameWithTitle: '', cashInHandValue: 0, cardInHandValue: 0, staffInHandValue: 0, multiplePaymentMethodsInHandValue: 0, creditInHandValue: 0, staffWelfareInHandValue: 0, voucherInHandValue: 0, iouInHandValue: 0, agentInHandValue: 0, chequeInHandValue: 0, slipInHandValue: 0, ewalletInHandValue: 0, patientDepositInHandValue: 0, patientPointsInHandValue: 0, onlineSettlementInHandValue: 0, noneInHandValue: 0, youOweMeInHandValue: 0, totalInHand: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { loggedUserDrawer: FinancialTransactionControllerLoggedUserDrawerView | null } = { loggedUserDrawer: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getLoggedUserDrawer().subscribe({
      next: (value) => { this.financialTransactionController.loggedUserDrawer = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.loggedUserDrawer', error); },
    });
  }
}
