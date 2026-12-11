import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsStockVariantApi } from '../api/reports-stock-variant.api';
import { ReportsStockVariantRecordedBillView, ReportsStockVariantRecordsView } from '../api/models';

@Component({
  selector: 'app-store-variant-category-stock-by-item',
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
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="fillCategoryStocks()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="saveRecord()" [disabled]="submitting()">Save Records</button>
      <!-- TODO(widget): p:dataTable bound to reportsStockVariant.records not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
    </form>
  `,
})
export class StoreVariantCategoryStockByItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
  });


  protected reportsStockVariant: { recordedBill: ReportsStockVariantRecordedBillView | null; systemStockValue: number | null; records: ReportsStockVariantRecordsView[] } = { recordedBill: null, systemStockValue: null, records: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsStockVariantApi: ReportsStockVariantApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockVariantApi.getRecordedBill().subscribe({
      next: (value) => { this.reportsStockVariant.recordedBill = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.recordedBill', error); },
    });
    this.reportsStockVariantApi.getSystemStockValue().subscribe({
      next: (value) => { this.reportsStockVariant.systemStockValue = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.systemStockValue', error); },
    });
    this.reportsStockVariantApi.getRecords().subscribe({
      next: (value) => { this.reportsStockVariant.records = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.records', error); },
    });
  }

  protected fillCategoryStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStockVariant.fillCategoryStocks
    // business logic not yet extracted for fillCategoryStocks — see eir::uir's module docs
    console.warn("fillCategoryStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStockVariant.recreateModel
    // business logic not yet extracted for recreateModel — see eir::uir's module docs
    console.warn("recreateModel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveRecord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStockVariant.saveRecord
    // business logic not yet extracted for saveRecord — see eir::uir's module docs
    console.warn("saveRecord: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/store/store_variant_category_stock_by_item.xhtml)
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
