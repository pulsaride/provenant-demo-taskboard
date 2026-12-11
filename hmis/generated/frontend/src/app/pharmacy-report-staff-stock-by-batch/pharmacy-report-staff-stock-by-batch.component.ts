import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ReportsStockApi } from '../api/reports-stock.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-pharmacy-report-staff-stock-by-batch',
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
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="fillStaffStocks()" [disabled]="submitting()">Search</button>
      <button type="button" (click)="createIssuePharmacyReport()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
    </form>
  `,
})
export class PharmacyReportStaffStockByBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { stockPurchaseValue: number | null; stockSaleValue: number | null } = { stockPurchaseValue: null, stockSaleValue: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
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
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }

  protected fillStaffStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportsStock.fillStaffStocks
    // business logic not yet extracted for fillStaffStocks — see eir::uir's module docs
    console.warn("fillStaffStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createIssuePharmacyReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.createIssuePharmacyReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createIssuePharmacyReport', error);
        this.submitting.set(false);
      },
    });
  }
}
