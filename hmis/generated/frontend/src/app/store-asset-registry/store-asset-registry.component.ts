import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { StoreReportsStockApi } from '../api/store-reports-stock.api';
import { StoreReportsStockFillDepartmentInventryStocksRequest, StoreReportsStockReportKeyWordView } from '../api/models';

@Component({
  selector: 'app-store-asset-registry',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentInventryStocks()" data-legacy-body>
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
      <!-- TODO(widget): au:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="mx-2 w-100" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool1" type="checkbox" formControlName="bool1" />
      <!-- TODO(widget-attributes): attributes bound to bool1 not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" [attr.disabled]="((storeReportsStock.reportKeyWord?.bool1 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" [attr.disabled]="((storeReportsStock.reportKeyWord?.bool1 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to storeReportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <button type="button" routerLink="/report-fixed-asset-addition-form" [queryParams]="conversation.carried()">report-fixed-asset-addition-form</button>
      <!-- TODO(f:ajax event=change process=&#64;this update=fdate tdate) bound to bool1: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StoreAssetRegistryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    item: [''],
    address: [''],
    bool1: [false],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected storeReportsStock: { reportKeyWord: StoreReportsStockReportKeyWordView | null; fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; stockSaleValue: number | null } = { reportKeyWord: null, fromDate: null, toDate: null, stockPurchaseValue: null, stockSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storeReportsStockApi: StoreReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeReportsStockApi.getReportKeyWord().subscribe({
      next: (value) => { this.storeReportsStock.reportKeyWord = value;  },
      error: (error: unknown) => { console.error('storeReportsStock.reportKeyWord', error); },
    });
    this.storeReportsStockApi.getFromDate().subscribe({
      next: (value) => { this.storeReportsStock.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('storeReportsStock.fromDate', error); },
    });
    this.storeReportsStockApi.getToDate().subscribe({
      next: (value) => { this.storeReportsStock.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('storeReportsStock.toDate', error); },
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

  protected fillDepartmentInventryStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDate: this.form.getRawValue().fromDate, item: this.form.getRawValue().item, reportKeyWordAddress: this.form.getRawValue().address, reportKeyWordBool1: this.form.getRawValue().bool1, toDate: this.form.getRawValue().toDate } as unknown as StoreReportsStockFillDepartmentInventryStocksRequest;
    this.storeReportsStockApi.fillDepartmentInventryStocks(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDepartmentInventryStocks', error);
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

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteStoreInventryItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreInventryItem', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
