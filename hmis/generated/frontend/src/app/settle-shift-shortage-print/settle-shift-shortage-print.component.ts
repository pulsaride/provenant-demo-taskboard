import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-settle-shift-shortage-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCashierShiftBillSearchWithTodayResults()" data-legacy-body>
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
      <!-- TODO(widget): output bound to financialTransactionController.currentPayment.paidValue not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Back to Search</button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.idStr not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.billTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.fromWebUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.idStr not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.billTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.currentPayment.paidValue not emitted: endpoint_not_available -->
      <span>{{ displayValues.shortageSettledSoFar }}</span>
      <span>{{ displayValues.shortageOutstanding }}</span>
      <!-- TODO(widget): output bound to financialTransactionController.currentBill.comments not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Back to Search</button>
    </form>
  `,
})
export class SettleShiftShortagePrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { shortageSettledSoFar: number; shortageOutstanding: number } = { shortageSettledSoFar: 0, shortageOutstanding: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { shortageSettledSoFar: number | null; shortageOutstanding: number | null } = { shortageSettledSoFar: null, shortageOutstanding: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getShortageSettledSoFar().subscribe({
      next: (value) => { this.financialTransactionController.shortageSettledSoFar = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.shortageSettledSoFar', error); },
    });
    this.financialTransactionControllerApi.getShortageOutstanding().subscribe({
      next: (value) => { this.financialTransactionController.shortageOutstanding = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.shortageOutstanding', error); },
    });
  }

  protected navigateToCashierShiftBillSearchWithTodayResults(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToCashierShiftBillSearchWithTodayResults().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cashier-shift-bill-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierShiftBillSearchWithTodayResults', error);
        this.submitting.set(false);
      },
    });
  }
}
