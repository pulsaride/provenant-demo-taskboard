import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-shift-end-cash-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillShiftEndCash()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="submit" class="ui-button-success m-1" [disabled]="submitting()">List All Shift End Cash </button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class) -->
    </form>
  `,
})
export class ShiftEndCashListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected financialTransactionController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewShiftEndCashInHandBill(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/cashier_reports/shift_end_cash_list.xhtml)
  // TODO(nav): outcome "shift_end_cash_in_hand_print?faces-redirect=true" -> /cashier-reports-shift-end-cash-in-hand-print; action method navigateToViewShiftEndCashInHandBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/shift_end_cash_list.xhtml)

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
  }

  protected fillShiftEndCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: financialTransactionController.fillShiftEndCash
    // business logic not yet extracted for fillShiftEndCash — see eir::uir's module docs
    console.warn("fillShiftEndCash: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
