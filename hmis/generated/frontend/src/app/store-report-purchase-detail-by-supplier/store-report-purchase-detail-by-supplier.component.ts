import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportPurchaseTotalView } from '../api/models';

@Component({
  selector: 'app-store-report-purchase-detail-by-supplier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPurchaseDetailTableStore()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <button type="submit" [disabled]="submitting()">Fill</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to commonReport.purchaseBilled.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.purchaseCancelled.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.purchaseReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.purchaseReturnCancel.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <div>
        Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.purchaseTotal; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.purchaseTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.purchaseTotal not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
    </form>
  `,
})
export class StoreReportPurchaseDetailBySupplierComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; purchaseTotal: CommonReportPurchaseTotalView[] } = { fromDate: null, toDate: null, purchaseTotal: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getPurchaseTotal().subscribe({
      next: (value) => { this.commonReport.purchaseTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.purchaseTotal', error); },
    });
  }

  protected createPurchaseDetailTableStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createPurchaseDetailTableStore
    // business logic not yet extracted for createPurchaseDetailTableStore — see eir::uir's module docs
    console.warn("createPurchaseDetailTableStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
