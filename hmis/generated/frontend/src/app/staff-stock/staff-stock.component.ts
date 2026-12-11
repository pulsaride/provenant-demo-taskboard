import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';

@Component({
  selector: 'app-staff-stock',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllStaffStocks()">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="ui-panel mb-3">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff Stock Report by Batch</span></div>
        <div class="ui-panel-content">
          <div class="row mb-3">
            <div class="col-md-4">
              <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
              <label class="fw-bold">Staff (Optional)</label>
              <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
            </div>
            <div class="col-md-4">
              <label for="item" class="fw-bold">Item (Optional)</label>
              <input id="item" type="text" autocomplete="off" placeholder="Select AMP..." [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
              <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
              <!-- TODO(ui_text): text_expression_not_carried -->
              <!-- TODO(ui_text): text_expression_not_carried -->
            </div>
            <div class="col-md-4">
              <label class="fw-bold">Actions</label>
              <div class="d-flex flex-wrap gap-2 mt-1">
                <button type="submit" class="ui-button-warning" [disabled]="submitting()">Process </button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
          <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:sortBy) -->
        </div>
      </div>
    </form>
  `,
})
export class StaffStockComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    item: [''],
  });


  protected reportsStock: { stockPurchaseValue: number | null; stockSaleValue: number | null; stockCostValue: number | null } = { stockPurchaseValue: null, stockSaleValue: null, stockCostValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/pharmacy/staff_stock.xhtml@3726)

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
    this.reportsStockApi.getStockCostValue().subscribe({
      next: (value) => { this.reportsStock.stockCostValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockCostValue', error); },
    });
  }

  protected fillAllStaffStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportsStock.fillAllStaffStocks
    // business logic not yet extracted for fillAllStaffStocks — see eir::uir's module docs
    console.warn("fillAllStaffStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
    this.itemControllerApi.getCompleteItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeItem', error),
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
