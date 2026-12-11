import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FinancialTransactionControllerSettleShiftShortageBillRequest } from '../api/models';

@Component({
  selector: 'app-settle-shift-shortage-bill',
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
      <!-- TODO(widget): call bound to billSearch.navigateToViewCashierShiftShortageBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.idStr not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.selectedBill.total not emitted: endpoint_not_available -->
      <span>{{ displayValues.shortageOutstanding }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidValue" type="text" formControlName="paidValue" class="w-100 text-end" />
      <!-- TODO(widget-attributes): attributes bound to paidValue not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="3"></textarea>
      <button type="button" (click)="settleShiftShortageBill()" [disabled]="submitting()">Confirm Settlement</button>
      <button type="button" (click)="navigateToCashierShiftBillSearchWithTodayResults()" [disabled]="submitting()">Back to Search</button>
    </form>
  `,
})
export class SettleShiftShortageBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { shortageOutstanding: number } = { shortageOutstanding: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paidValue: [0],
    comments: [''],
  });


  protected financialTransactionController: { shortageOutstanding: number | null } = { shortageOutstanding: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewCashierShiftShortageBill(path): argument binding unproven, no call emitted (source: src/main/webapp/cashier/settle_shift_shortage_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getShortageOutstanding().subscribe({
      next: (value) => { this.financialTransactionController.shortageOutstanding = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.shortageOutstanding', error); },
    });
  }

  protected settleShiftShortageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/settle_shift_shortage_bill.xhtml)
    const body = { currentBillComments: this.form.getRawValue().comments, currentPaymentPaidValue: this.form.getRawValue().paidValue } as unknown as FinancialTransactionControllerSettleShiftShortageBillRequest;
    this.financialTransactionControllerApi.settleShiftShortageBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleShiftShortageBill', error);
        this.submitting.set(false);
      },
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
