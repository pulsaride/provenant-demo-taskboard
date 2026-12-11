import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { DepartmentType, ReportsStockFillDepartmentNonEmptyItemStocksRequest, ReportsStockPrepareForPrintRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-by-item-dto',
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
      <label for="category" class="mb-0">Category</label>
      <select id="category" formControlName="category">
        <option [ngValue]="null">All Categories</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: filter, filterMatchMode -->
      <label for="dosageForm" class="mb-0">Dosage Form</label>
      <select id="dosageForm" formControlName="dosageForm">
        <option [ngValue]="null">All Dosage Forms</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to dosageForm not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <label for="includeZeroStock" class="ms-1"> Include items with zero stock</label>
      <input id="includeZeroStock" type="checkbox" formControlName="includeZeroStock" />
      <button type="button" class="ui-button-warning mx-1" (click)="fillDepartmentNonEmptyItemStocks()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-info mx-1" (click)="prepareForPrint()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stockReportByItemDTOS not emitted: table_attributes_unsupported (ajax, column:headerText, column:sortBy, columnGroup, paginator) -->
      <!-- TODO(p:commandButton event=action oncomplete=alignStockByItemColumns(); &#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to reportsStock.prepareForPrint: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=click listener=#&#123;reportsStock.prepareForView()&#125; oncomplete=alignStockByItemColumns() update=:frm:tbl) bound to offset:8629: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;reportsStock.prepareForView()&#125; oncomplete=alignStockByItemColumns() update=:frm:tbl) bound to offset:8629: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=page oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=page oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=sort oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=sort oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=filter oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=filter oncomplete=alignStockByItemColumns()) bound to reportsStock.stockReportByItemDTOS: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class PharmacyReportDepartmentStockByItemDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dosageForm: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    includeZeroStock: [false],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected reportsStock: { selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; includeZeroStock: boolean | null; selectedDepartmentTypesPrintDisplay: string | null; stockPurchaseValue: number | null; stockSaleValue: number | null } = { selectedDepartmentTypes: [], availableDepartmentTypes: [], includeZeroStock: null, selectedDepartmentTypesPrintDisplay: null, stockPurchaseValue: null, stockSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.reportsStockApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.reportsStock.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('reportsStock.selectedDepartmentTypes', error); },
    });
    this.reportsStockApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.reportsStock.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('reportsStock.availableDepartmentTypes', error); },
    });
    this.reportsStockApi.getIncludeZeroStock().subscribe({
      next: (value) => { this.reportsStock.includeZeroStock = value; /* TODO(read): scalar_control_not_proven: reportsStock.includeZeroStock */ },
      error: (error: unknown) => { console.error('reportsStock.includeZeroStock', error); },
    });
    this.reportsStockApi.getSelectedDepartmentTypesPrintDisplay().subscribe({
      next: (value) => { this.reportsStock.selectedDepartmentTypesPrintDisplay = value;  },
      error: (error: unknown) => { console.error('reportsStock.selectedDepartmentTypesPrintDisplay', error); },
    });
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected fillDepartmentNonEmptyItemStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: reportsStock.fillDepartmentNonEmptyItemStocks
    // business logic not yet extracted for fillDepartmentNonEmptyItemStocks — see eir::uir's module docs
    console.warn("fillDepartmentNonEmptyItemStocks: business logic not yet extracted — see eir::uir's module docs");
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
