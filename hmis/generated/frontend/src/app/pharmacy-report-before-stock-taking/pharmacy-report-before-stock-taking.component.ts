import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { ReportsStockReportKeyWordView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-before-stock-taking',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillCategoryStocksNew()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string">
        <option value="0">All Batch</option>
        <option value="1">Only Item</option>
        <option value="2">Item By Sale Rate</option>
        <option value="3">Extra Medicine</option>
        <option value="4">Extra Note</option>
      </select>
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
    </form>
  `,
})
export class PharmacyReportBeforeStockTakingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    string: [''],
  });


  protected reportsStock: { reportKeyWord: ReportsStockReportKeyWordView | null; reportKeyWordFilterTypeLabel: string | null; stockPurchaseValue: number | null } = { reportKeyWord: null, reportKeyWordFilterTypeLabel: null, stockPurchaseValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getReportKeyWord().subscribe({
      next: (value) => { this.reportsStock.reportKeyWord = value;  },
      error: (error: unknown) => { console.error('reportsStock.reportKeyWord', error); },
    });
    this.reportsStockApi.getReportKeyWordFilterTypeLabel().subscribe({
      next: (value) => { this.reportsStock.reportKeyWordFilterTypeLabel = value;  },
      error: (error: unknown) => { console.error('reportsStock.reportKeyWordFilterTypeLabel', error); },
    });
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
  }

  protected fillCategoryStocksNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStock.fillCategoryStocksNew
    // business logic not yet extracted for fillCategoryStocksNew — see eir::uir's module docs
    console.warn("fillCategoryStocksNew: business logic not yet extracted — see eir::uir's module docs");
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
