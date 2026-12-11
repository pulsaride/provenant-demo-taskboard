import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { StoreReportsStockApi } from '../api/store-reports-stock.api';
import { StoreReportsStockFillDepartmentNonmovingStocksRequest, StoreReportsStockFillOneYearNonmovingRequest, StoreReportsStockFillSixMonthsNonmovingRequest, StoreReportsStockFillThreeMonthsNonmovingRequest } from '../api/models';

@Component({
  selector: 'app-store-report-department-non-moving',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDateE" type="text" formControlName="fromDateE" />
      <!-- TODO(widget-attributes): attributes bound to fromDateE not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDateE" type="text" formControlName="toDateE" />
      <!-- TODO(widget-attributes): attributes bound to toDateE not reproduced: class, inputStyleClass, pattern -->
      <button type="button" (click)="fillThreeMonthsNonmoving()" [disabled]="submitting()">Three Months Nonmoving</button>
      <button type="button" (click)="fillSixMonthsNonmoving()" [disabled]="submitting()">Six Months Nonmoving</button>
      <button type="button" (click)="fillOneYearNonmoving()" [disabled]="submitting()">One Year Nonmoving</button>
      <button type="button" (click)="fillDepartmentNonmovingStocks()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to storeReportsStock.stocks not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class StoreReportDepartmentNonMovingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    fromDateE: [null as string | null],
    toDateE: [null as string | null],
  });


  protected storeReportsStock: { fromDateE: string | null; toDateE: string | null; stockPurchaseValue: number | null; stockSaleValue: number | null } = { fromDateE: null, toDateE: null, stockPurchaseValue: null, stockSaleValue: null };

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
    this.storeReportsStockApi.getFromDateE().subscribe({
      next: (value) => { this.storeReportsStock.fromDateE = value; if (value != null) { this.form.patchValue({ fromDateE: value }); } },
      error: (error: unknown) => { console.error('storeReportsStock.fromDateE', error); },
    });
    this.storeReportsStockApi.getToDateE().subscribe({
      next: (value) => { this.storeReportsStock.toDateE = value; if (value != null) { this.form.patchValue({ toDateE: value }); } },
      error: (error: unknown) => { console.error('storeReportsStock.toDateE', error); },
    });
    this.storeReportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.storeReportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('storeReportsStock.stockPurchaseValue', error); },
    });
    this.storeReportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.storeReportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('storeReportsStock.stockSaleValue', error); },
    });
  }

  protected fillThreeMonthsNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDateE: this.form.getRawValue().fromDateE, toDateE: this.form.getRawValue().toDateE } as unknown as StoreReportsStockFillThreeMonthsNonmovingRequest;
    this.storeReportsStockApi.fillThreeMonthsNonmoving(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillThreeMonthsNonmoving', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillSixMonthsNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDateE: this.form.getRawValue().fromDateE, toDateE: this.form.getRawValue().toDateE } as unknown as StoreReportsStockFillSixMonthsNonmovingRequest;
    this.storeReportsStockApi.fillSixMonthsNonmoving(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSixMonthsNonmoving', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillOneYearNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDateE: this.form.getRawValue().fromDateE, toDateE: this.form.getRawValue().toDateE } as unknown as StoreReportsStockFillOneYearNonmovingRequest;
    this.storeReportsStockApi.fillOneYearNonmoving(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillOneYearNonmoving', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillDepartmentNonmovingStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDateE: this.form.getRawValue().fromDateE, toDateE: this.form.getRawValue().toDateE } as unknown as StoreReportsStockFillDepartmentNonmovingStocksRequest;
    this.storeReportsStockApi.fillDepartmentNonmovingStocks(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDepartmentNonmovingStocks', error);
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
