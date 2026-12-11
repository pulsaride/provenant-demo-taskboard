import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportsStockApi } from '../api/reports-stock.api';
import { ReportsStockFillDepartmentStocksRequest, ReportsStockPrepareForPrintRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-by-batch',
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
      <button type="button" (click)="fillDepartmentStocks()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="prepareForPrint()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy, columnGroup, paginator) -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-info event=action oncomplete=&#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to reportsStock.prepareForPrint: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-info event=action oncomplete=&#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to reportsStock.prepareForPrint: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=click listener=#&#123;reportsStock.prepareForView()&#125; update=:frm:tbl) bound to offset:2687: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyReportDepartmentStockByBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { stockPurchaseValue: number | null; stockCostValue: number | null; stockSaleValue: number | null } = { stockPurchaseValue: null, stockCostValue: null, stockSaleValue: null };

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
    this.reportsStockApi.getStockCostValue().subscribe({
      next: (value) => { this.reportsStock.stockCostValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockCostValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
  }

  protected fillDepartmentStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: reportsStock.fillDepartmentStocks
    // business logic not yet extracted for fillDepartmentStocks — see eir::uir's module docs
    console.warn("fillDepartmentStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareForPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: reportsStock.prepareForPrint
    // business logic not yet extracted for prepareForPrint — see eir::uir's module docs
    console.warn("prepareForPrint: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
