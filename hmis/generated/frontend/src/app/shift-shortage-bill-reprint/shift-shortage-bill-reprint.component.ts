import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-shortage-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <button type="button" (click)="navigateToSettleShiftShortageBill()" [disabled]="submitting()">Settle This Shortage</button>
      <!-- TODO(widget): output bound to billSearch.bill.total not emitted: endpoint_not_available -->
      <span>{{ displayValues.shortageSettledSoFar }}</span>
      <span>{{ displayValues.shortageOutstanding }}</span>
      <!-- TODO(widget): output bound to billSearch.bill.fromWebUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="shortageCancellationComment" formControlName="shortageCancellationComment" class="w-100" placeholder="Enter reason for cancellation (required)" rows="2"></textarea>
      <button type="button" (click)="cancelShiftShortageBill()" [disabled]="submitting()">Cancel This Shortage</button>
      <button type="button" routerLink="/cashier-shift-bill-search">cashier-shift-bill-search</button>
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:6811: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ShiftShortageBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { shortageSettledSoFar: number; shortageOutstanding: number } = { shortageSettledSoFar: 0, shortageOutstanding: 0 };
  protected readonly form = this.fb.nonNullable.group({
    shortageCancellationComment: [''],
  });


  protected financialTransactionController: { shortageSettledSoFar: number | null; shortageOutstanding: number | null; shortageCancellationComment: string | null } = { shortageSettledSoFar: null, shortageOutstanding: null, shortageCancellationComment: null };

  constructor(
    private readonly fb: FormBuilder,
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
    this.financialTransactionControllerApi.getShortageCancellationComment().subscribe({
      next: (value) => { this.financialTransactionController.shortageCancellationComment = value; if (value != null) { this.form.patchValue({ shortageCancellationComment: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.shortageCancellationComment', error); },
    });
  }

  protected navigateToSettleShiftShortageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/shift_shortage_bill_reprint.xhtml)
    const body: string = this.form.getRawValue().shortageCancellationComment;
    this.financialTransactionControllerApi.navigateToSettleShiftShortageBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettleShiftShortageBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelShiftShortageBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/shift_shortage_bill_reprint.xhtml)
    const body: string = this.form.getRawValue().shortageCancellationComment;
    this.financialTransactionControllerApi.cancelShiftShortageBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelShiftShortageBill', error);
        this.submitting.set(false);
      },
    });
  }
}
