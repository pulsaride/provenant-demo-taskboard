import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-analytics-day-end-summery',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="webUser" formControlName="webUser">
        <option [ngValue]="null">Select a user</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: class, filter -->
      <button type="button" (click)="processDayEndSummary()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCash()" [disabled]="submitting()">Cash</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCard()" [disabled]="submitting()">Card</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Voucher</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Other</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.paymentSummaryBundle.reportTemplateRows not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.paymentsFromShiftSratToNow not emitted: endpoint_not_available -->
    </form>
  `,
})
export class AnalyticsDayEndSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected financialTransactionController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected webUserController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFromDate().subscribe({
      next: (value) => { this.financialTransactionController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.fromDate', error); },
    });
    this.financialTransactionControllerApi.getToDate().subscribe({
      next: (value) => { this.financialTransactionController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('financialTransactionController.toDate', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.webUserController.items = value;  },
      error: (error: unknown) => { console.error('webUserController.items', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserController.items items', error); },
    });
  }

  protected processDayEndSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.processDayEndSummary
    // business logic not yet extracted for processDayEndSummary — see eir::uir's module docs
    console.warn("processDayEndSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCash
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCash — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCash: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/analytics/day_end_summery.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCard
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCard — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCard: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/analytics/day_end_summery.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/analytics/day_end_summery.xhtml)
    this.submitting.set(false);
  }
}
