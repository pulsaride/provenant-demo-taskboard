import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-accept-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateBackToPaymentHandoverAccept()" data-legacy-body>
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
      <!-- TODO(widget): output bound to financialTransactionController.selectedBundle.date not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Back</button>
      <span>{{ displayValues.handoverAcceptSelectSelectedTotal }}</span>
      <span>{{ displayValues.handoverAcceptSelectTotalValue }}</span>
      <!-- TODO(widget): p:progressBar bound to handoverAcceptSelectProgressPercent not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.selectedBundle.denominationTransactions not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(p:ajax event= listener=#&#123;financialTransactionController.calculateHandoverAcceptSelectSelectedTotal()&#125; update=:frmAcceptSelect:gpProgress) bound to offset:7108: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HandoverAcceptSelectComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { handoverAcceptSelectSelectedTotal: number; handoverAcceptSelectTotalValue: number } = { handoverAcceptSelectSelectedTotal: 0, handoverAcceptSelectTotalValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { handoverAcceptSelectSelectedTotal: number | null; handoverAcceptSelectTotalValue: number | null } = { handoverAcceptSelectSelectedTotal: null, handoverAcceptSelectTotalValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getHandoverAcceptSelectSelectedTotal().subscribe({
      next: (value) => { this.financialTransactionController.handoverAcceptSelectSelectedTotal = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.handoverAcceptSelectSelectedTotal', error); },
    });
    this.financialTransactionControllerApi.getHandoverAcceptSelectTotalValue().subscribe({
      next: (value) => { this.financialTransactionController.handoverAcceptSelectTotalValue = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.handoverAcceptSelectTotalValue', error); },
    });
  }

  protected navigateBackToPaymentHandoverAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateBackToPaymentHandoverAccept().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-accept');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToPaymentHandoverAccept', error);
        this.submitting.set(false);
      },
    });
  }
}
