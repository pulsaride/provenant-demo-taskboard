import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-view',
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
      <button type="button" (click)="navigateToHandoverViewPrintSummary()" [disabled]="submitting()">To Print Summary</button>
      <button type="button" (click)="navigateToHandoverViewPrintDetails()" [disabled]="submitting()">To Print Details</button>
      <button type="button" (click)="navigateToHandoverAcceptBillReprintFromReport()" [disabled]="submitting()">Print Accept Bill</button>
    </form>
  `,
})
export class HandoverViewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  protected navigateToHandoverViewPrintSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToHandoverViewPrintSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-view-print-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverViewPrintSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverViewPrintDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToHandoverViewPrintDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/handover-view-print-details');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverViewPrintDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHandoverAcceptBillReprintFromReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/handover_view.xhtml)
    // TODO(nav): outcome "/cashier/handover_accept_bill_print?faces-redirect=true" -> /handover-accept-bill-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_view.xhtml)
    this.financialTransactionControllerApi.navigateToHandoverAcceptBillReprintFromReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHandoverAcceptBillReprintFromReport', error);
        this.submitting.set(false);
      },
    });
  }
}
