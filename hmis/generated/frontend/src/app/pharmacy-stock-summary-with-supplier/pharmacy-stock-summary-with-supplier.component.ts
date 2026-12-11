import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportsStockApi } from '../api/reports-stock.api';

@Component({
  selector: 'app-pharmacy-stock-summary-with-supplier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllSuppliersStocks()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (maxlength) -->
      <button type="submit" class="ui-button-success m-1" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.records not emitted: table_attributes_unsupported (column:sortBy) -->
      <button type="button" routerLink="/pharmacy-stock-summary-with-supplier-print">pharmacy-stock-summary-with-supplier-print</button>
    </form>
  `,
})
export class PharmacyStockSummaryWithSupplierComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { stockPurchaseValue: number | null; stockSaleValue: number | null } = { stockPurchaseValue: null, stockSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
  }

  protected fillAllSuppliersStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportsStock.fillAllSuppliersStocks
    // business logic not yet extracted for fillAllSuppliersStocks — see eir::uir's module docs
    console.warn("fillAllSuppliersStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
