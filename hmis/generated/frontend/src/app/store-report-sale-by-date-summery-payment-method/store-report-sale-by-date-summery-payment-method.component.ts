import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StoreSaleReportApi } from '../api/store-sale-report.api';
import { StoreSaleReportBilledPaymentSummeryView } from '../api/models';

@Component({
  selector: 'app-store-report-sale-by-date-summery-payment-method',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSalePaymentMethod()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to storeSaleReport.billedPaymentSummery.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <span>{{ displayValues.grantCashTotal }}</span>
      <span>{{ displayValues.grantCreditTotal }}</span>
      <span>{{ displayValues.grantCardTotal }}</span>
    </form>
  `,
})
export class StoreReportSaleByDateSummeryPaymentMethodComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grantCashTotal: number; grantCreditTotal: number; grantCardTotal: number } = { grantCashTotal: 0, grantCreditTotal: 0, grantCardTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected storeSaleReport: { fromDate: string | null; toDate: string | null; billedPaymentSummery: StoreSaleReportBilledPaymentSummeryView | null; grantCashTotal: number | null; grantCreditTotal: number | null; grantCardTotal: number | null } = { fromDate: null, toDate: null, billedPaymentSummery: null, grantCashTotal: null, grantCreditTotal: null, grantCardTotal: null };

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
    this.storeSaleReportApi.getBilledPaymentSummery().subscribe({
      next: (value) => { this.storeSaleReport.billedPaymentSummery = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.billedPaymentSummery', error); },
    });
    this.storeSaleReportApi.getGrantCashTotal().subscribe({
      next: (value) => { this.storeSaleReport.grantCashTotal = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.grantCashTotal', error); },
    });
    this.storeSaleReportApi.getGrantCreditTotal().subscribe({
      next: (value) => { this.storeSaleReport.grantCreditTotal = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.grantCreditTotal', error); },
    });
    this.storeSaleReportApi.getGrantCardTotal().subscribe({
      next: (value) => { this.storeSaleReport.grantCardTotal = value;  },
      error: (error: unknown) => { console.error('storeSaleReport.grantCardTotal', error); },
    });
  }

  protected createSalePaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeSaleReport.createSalePaymentMethod
    // business logic not yet extracted for createSalePaymentMethod — see eir::uir's module docs
    console.warn("createSalePaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
