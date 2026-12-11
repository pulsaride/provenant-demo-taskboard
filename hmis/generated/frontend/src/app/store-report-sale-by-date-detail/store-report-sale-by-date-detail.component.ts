import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StoreSaleReportApi } from '../api/store-sale-report.api';

@Component({
  selector: 'app-store-report-sale-by-date-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSaleReportByDateDetail()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to storeSaleReport.billedDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to storeSaleReport.cancelledDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to storeSaleReport.refundedDetail.datedBills not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <span>{{ displayValues.grantDiscount }}</span>
      <span>{{ displayValues.grantNetTotal }}</span>
    </form>
  `,
})
export class StoreReportSaleByDateDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grantDiscount: number; grantNetTotal: number } = { grantDiscount: 0, grantNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected storeSaleReport: { fromDate: string | null; toDate: string | null; grantDiscount: number | null; grantNetTotal: number | null } = { fromDate: null, toDate: null, grantDiscount: null, grantNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly storeSaleReportApi: StoreSaleReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeSaleReportApi.getFromDate().subscribe({
      next: (value) => { this.storeSaleReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('storeSaleReport.fromDate', error); },
    });
    this.storeSaleReportApi.getToDate().subscribe({
      next: (value) => { this.storeSaleReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('storeSaleReport.toDate', error); },
    });
    this.storeSaleReportApi.getGrantDiscount().subscribe({
      next: (value) => { this.storeSaleReport.grantDiscount = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.grantDiscount', error); },
    });
    this.storeSaleReportApi.getGrantNetTotal().subscribe({
      next: (value) => { this.storeSaleReport.grantNetTotal = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.grantNetTotal', error); },
    });
  }

  protected createSaleReportByDateDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeSaleReport.createSaleReportByDateDetail
    // business logic not yet extracted for createSaleReportByDateDetail — see eir::uir's module docs
    console.warn("createSaleReportByDateDetail: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
