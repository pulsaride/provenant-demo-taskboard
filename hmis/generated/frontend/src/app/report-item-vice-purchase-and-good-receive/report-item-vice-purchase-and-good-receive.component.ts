import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { ReportViewType } from '../api/models';

@Component({
  selector: 'app-report-item-vice-purchase-and-good-receive',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processItemVicePurchaseAndGoodReceive()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:source_shape (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to supplier not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to selectedItem not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of pharmacyProcurementByBillItemViewTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.rows not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, globalFilter) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.rows not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, globalFilter) -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to billSearch.navigateToViewBillByAtomicBillTypeByBillId: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to billSearch.navigateToViewBillByAtomicBillTypeByBillItemId: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ReportItemVicePurchaseAndGoodReceiveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly pharmacyProcurementByBillItemViewTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    reportType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { pharmacyProcurementByBillItemViewTypes: Record<string, string>[] } = { pharmacyProcurementByBillItemViewTypes: [] };

  protected pharmacyPurchaseController: { fromDate: string | null; toDate: string | null; reportType: ReportViewType | null } = { fromDate: null, toDate: null, reportType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/report_item_vice_purchase_and_good_receive.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillItemId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/report_item_vice_purchase_and_good_receive.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyPurchaseControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyPurchaseController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.fromDate', error); },
    });
    this.pharmacyPurchaseControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyPurchaseController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.toDate', error); },
    });
    this.pharmacyPurchaseControllerApi.getReportType().subscribe({
      next: (value) => { this.pharmacyPurchaseController.reportType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.reportType', error); },
    });
    this.enumControllerApi.getPharmacyProcurementByBillItemViewTypes().subscribe({
      next: (value) => { this.enumController.pharmacyProcurementByBillItemViewTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyProcurementByBillItemViewTypes', error); },
    });
    this.enumControllerApi.getPharmacyProcurementByBillItemViewTypes().subscribe({
      next: (value) => { this.pharmacyProcurementByBillItemViewTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyProcurementByBillItemViewTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportType', this.pharmacyProcurementByBillItemViewTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processItemVicePurchaseAndGoodReceive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyPurchaseController.processItemVicePurchaseAndGoodReceive
    // business logic not yet extracted for processItemVicePurchaseAndGoodReceive — see eir::uir's module docs
    console.warn("processItemVicePurchaseAndGoodReceive: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
