import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { StoreErrorCheckingApi } from '../api/store-error-checking.api';

@Component({
  selector: 'app-store-error-checking-date',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (placeholder) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (placeholder) -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" placeholder="Item" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(widget): p:dataTable bound to storeErrorChecking.billItems not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreErrorCheckingDateComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    item: [''],
  });


  protected storeErrorChecking: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storeErrorCheckingApi: StoreErrorCheckingApi,
  ) {}
  // TODO(nav): outcome "#{storeErrorChecking.listPharmacyMovementByDateRangeOnlyStockChange() }" unresolved: action_expression_unsupported (source: src/main/webapp/store/store_error_checking_date.xhtml@2937)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeErrorCheckingApi.getFromDate().subscribe({
      next: (value) => { this.storeErrorChecking.fromDate = value; /* TODO(read): scalar_control_not_proven: storeErrorChecking.fromDate */ },
      error: (error: unknown) => { console.error('storeErrorChecking.fromDate', error); },
    });
    this.storeErrorCheckingApi.getToDate().subscribe({
      next: (value) => { this.storeErrorChecking.toDate = value; /* TODO(read): scalar_control_not_proven: storeErrorChecking.toDate */ },
      error: (error: unknown) => { console.error('storeErrorChecking.toDate', error); },
    });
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
    this.itemControllerApi.getCompleteStoreItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreItem', error),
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
