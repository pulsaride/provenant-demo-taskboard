import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { StockHistoryControllerApi } from '../api/stock-history-controller.api';
import { DepartmentType, StockHistoryControllerPharmacyStockHistoriesArchiveView } from '../api/models';

@Component({
  selector: 'app-pharmacy-department-stock-history',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: entity_converter_not_proven:force_selection_absent -->
      <label for="includeArchived" class="mx-2">Include Archived</label>
      <input id="includeArchived" type="checkbox" formControlName="includeArchived" />
      <button type="button" (click)="fillHistoryAvailableDays()" [disabled]="submitting()">Display Available Days</button>
      <button type="button" (click)="recordHistory()" [disabled]="submitting()">Record History Now</button>
      <!-- TODO(widget): p:dataTable bound to stockHistoryController.pharmacyStockHistoryDays not emitted: repeat_source_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType">
        <option [ngValue]="null">Select Type</option>
        @for (item of departmentTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: class -->
      <button type="button" (click)="fillStockHistoriesWithZero()" [disabled]="submitting()">Display History</button>
      <button type="button" (click)="fillStockHistoriesWithOutZero()" [disabled]="submitting()">Display History(Stock With Out Zero) </button>
      <!-- TODO(widget): p:dataTable bound to stockHistoryController.pharmacyStockHistories not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to stockHistoryController.pharmacyStockHistoriesArchive not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblHistories&#39;,view).clientId&#125;) bound to departmentController.completeDept: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyDepartmentStockHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    includeArchived: [false],
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected stockHistoryController: { fromDate: string | null; toDate: string | null; includeArchived: boolean | null; departmentType: DepartmentType | null; historyDate: string | null; totalStockPurchaseValue: number | null; totalStockSaleValue: number | null; pharmacyStockHistoriesArchive: StockHistoryControllerPharmacyStockHistoriesArchiveView[] } = { fromDate: null, toDate: null, includeArchived: null, departmentType: null, historyDate: null, totalStockPurchaseValue: null, totalStockSaleValue: null, pharmacyStockHistoriesArchive: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly stockHistoryControllerApi: StockHistoryControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_department_stock_history.xhtml@7042)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.stockHistoryControllerApi.getFromDate().subscribe({
      next: (value) => { this.stockHistoryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('stockHistoryController.fromDate', error); },
    });
    this.stockHistoryControllerApi.getToDate().subscribe({
      next: (value) => { this.stockHistoryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('stockHistoryController.toDate', error); },
    });
    this.stockHistoryControllerApi.getIncludeArchived().subscribe({
      next: (value) => { this.stockHistoryController.includeArchived = value; /* TODO(read): scalar_control_not_proven: stockHistoryController.includeArchived */ },
      error: (error: unknown) => { console.error('stockHistoryController.includeArchived', error); },
    });
    this.stockHistoryControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.stockHistoryController.departmentType = value;  },
      error: (error: unknown) => { console.error('stockHistoryController.departmentType', error); },
    });
    this.stockHistoryControllerApi.getHistoryDate().subscribe({
      next: (value) => { this.stockHistoryController.historyDate = value;  },
      error: (error: unknown) => { console.error('stockHistoryController.historyDate', error); },
    });
    this.stockHistoryControllerApi.getTotalStockPurchaseValue().subscribe({
      next: (value) => { this.stockHistoryController.totalStockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('stockHistoryController.totalStockPurchaseValue', error); },
    });
    this.stockHistoryControllerApi.getTotalStockSaleValue().subscribe({
      next: (value) => { this.stockHistoryController.totalStockSaleValue = value;  },
      error: (error: unknown) => { console.error('stockHistoryController.totalStockSaleValue', error); },
    });
    this.stockHistoryControllerApi.getPharmacyStockHistoriesArchive().subscribe({
      next: (value) => { this.stockHistoryController.pharmacyStockHistoriesArchive = value;  },
      error: (error: unknown) => { console.error('stockHistoryController.pharmacyStockHistoriesArchive', error); },
    });
    this.enumControllerApi.getDepartmentType$1().subscribe({
      next: (value) => { this.departmentTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.departmentType~1 items', error); },
    });
  }

  protected fillHistoryAvailableDays(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: stockHistoryController.fillHistoryAvailableDays
    // business logic not yet extracted for fillHistoryAvailableDays — see eir::uir's module docs
    console.warn("fillHistoryAvailableDays: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recordHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: stockHistoryController.recordHistory
    // business logic not yet extracted for recordHistory — see eir::uir's module docs
    console.warn("recordHistory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillStockHistoriesWithZero(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: stockHistoryController.fillStockHistoriesWithZero
    // business logic not yet extracted for fillStockHistoriesWithZero — see eir::uir's module docs
    console.warn("fillStockHistoriesWithZero: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillStockHistoriesWithOutZero(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: stockHistoryController.fillStockHistoriesWithOutZero
    // business logic not yet extracted for fillStockHistoriesWithOutZero — see eir::uir's module docs
    console.warn("fillStockHistoriesWithOutZero: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
