import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { StoreReportsStockApi } from '../api/store-reports-stock.api';
import { StoreReportsStockFillDepartmentNonEmptyItemStocksRequest, StoreReportsStockPrepareForPrintRequest } from '../api/models';

@Component({
  selector: 'app-store-report-department-stock-by-item',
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
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <button type="button" (click)="fillDepartmentNonEmptyItemStocks()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="prepareForPrint()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): p:dataTable bound to storeReportsStock.pharmacyStockRows not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup, paginator) -->
      <!-- TODO(p:commandButton class=ui-button-info event=action oncomplete=&#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to storeReportsStock.prepareForPrint: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action oncomplete=&#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to storeReportsStock.prepareForPrint: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=click listener=#&#123;storeReportsStock.prepareForView()&#125; update=:frm:tbl) bound to offset:1971: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreReportDepartmentStockByItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
  });


  protected storeReportsStock: { stockPurchaseValue: number | null; stockSaleValue: number | null } = { stockPurchaseValue: null, stockSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly storeReportsStockApi: StoreReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeReportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.storeReportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('storeReportsStock.stockPurchaseValue', error); },
    });
    this.storeReportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.storeReportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('storeReportsStock.stockSaleValue', error); },
    });
  }

  protected fillDepartmentNonEmptyItemStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department } as unknown as StoreReportsStockFillDepartmentNonEmptyItemStocksRequest;
    this.storeReportsStockApi.fillDepartmentNonEmptyItemStocks(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDepartmentNonEmptyItemStocks', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareForPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department } as unknown as StoreReportsStockPrepareForPrintRequest;
    this.storeReportsStockApi.prepareForPrint(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareForPrint', error);
        this.submitting.set(false);
      },
    });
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
