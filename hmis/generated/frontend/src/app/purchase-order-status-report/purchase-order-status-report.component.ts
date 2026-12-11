import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PurchaseOrderStatusReportControllerApi } from '../api/purchase-order-status-report-controller.api';
import { PurchaseOrderStatusReportControllerRowsView } from '../api/models';

@Component({
  selector: 'app-purchase-order-status-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processReport()" data-legacy-body>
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
      <label for="status" class="mb-0">Report Type</label>
      <select id="status" formControlName="status" (change)="ajax_status_change()">
        @for (item of statusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to supplier not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): output bound to purchaseOrderStatusReportController.status.label not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to purchaseOrderStatusReportController.rows not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(widget): output bound to purchaseOrderStatusReportController.status.label not emitted: endpoint_not_available -->
      <!-- TODO(widget): h:dataTable bound to purchaseOrderStatusReportController.rows not emitted: table_attributes_unsupported (column:rendered) -->
    </form>
  `,
})
export class PurchaseOrderStatusReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared PurchaseOrderStatus[]); not extracted yet
  protected readonly statusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    status: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected purchaseOrderStatusReportController: { fromDate: string | null; toDate: string | null; netTotal: number | null; rows: PurchaseOrderStatusReportControllerRowsView[] } = { fromDate: null, toDate: null, netTotal: null, rows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly purchaseOrderStatusReportControllerApi: PurchaseOrderStatusReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.purchaseOrderStatusReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.purchaseOrderStatusReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('purchaseOrderStatusReportController.fromDate', error); },
    });
    this.purchaseOrderStatusReportControllerApi.getToDate().subscribe({
      next: (value) => { this.purchaseOrderStatusReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('purchaseOrderStatusReportController.toDate', error); },
    });
    this.purchaseOrderStatusReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.purchaseOrderStatusReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('purchaseOrderStatusReportController.netTotal', error); },
    });
    this.purchaseOrderStatusReportControllerApi.getRows().subscribe({
      next: (value) => { this.purchaseOrderStatusReportController.rows = value;  },
      error: (error: unknown) => { console.error('purchaseOrderStatusReportController.rows', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured: purchaseOrderStatusReportController.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_status_change(): void {
    if (this.form.controls['status'].invalid) {
      this.form.controls['status'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for purchaseOrderStatusReportController.onStatusChange
  }
}
