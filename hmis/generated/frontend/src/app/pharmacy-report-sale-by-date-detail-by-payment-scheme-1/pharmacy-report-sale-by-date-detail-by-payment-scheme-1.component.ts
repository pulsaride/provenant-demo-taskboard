import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView, PharmacySaleReportControllerPaymentSchemeSummerysView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-sale-by-date-detail-by-payment-scheme-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSalereportByDateSummeryPaymentscheam()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.paymentSchemeSummerys not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.paymentSchemeSummeryWholeSale not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class PharmacyReportSaleByDateDetailByPaymentScheme1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; billTotal: number | null; discountTotal: number | null; canTotal: number | null; refTotal: number | null; billTotalWholeSale: number | null; canTotalWholeSale: number | null; refTotalWholeSale: number | null; paymentSchemeSummerys: PharmacySaleReportControllerPaymentSchemeSummerysView[]; paymentSchemeSummeryWholeSale: PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView[] } = { fromDate: null, toDate: null, billTotal: null, discountTotal: null, canTotal: null, refTotal: null, billTotalWholeSale: null, canTotalWholeSale: null, refTotalWholeSale: null, paymentSchemeSummerys: [], paymentSchemeSummeryWholeSale: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getBillTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.billTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.discountTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.discountTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getCanTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.canTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.canTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getRefTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.refTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.refTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getBillTotalWholeSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.billTotalWholeSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billTotalWholeSale', error); },
    });
    this.pharmacySaleReportControllerApi.getCanTotalWholeSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.canTotalWholeSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.canTotalWholeSale', error); },
    });
    this.pharmacySaleReportControllerApi.getRefTotalWholeSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.refTotalWholeSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.refTotalWholeSale', error); },
    });
    this.pharmacySaleReportControllerApi.getPaymentSchemeSummerys().subscribe({
      next: (value) => { this.pharmacySaleReportController.paymentSchemeSummerys = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.paymentSchemeSummerys', error); },
    });
    this.pharmacySaleReportControllerApi.getPaymentSchemeSummeryWholeSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.paymentSchemeSummeryWholeSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.paymentSchemeSummeryWholeSale', error); },
    });
  }

  protected createSalereportByDateSummeryPaymentscheam(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySaleReportController.createSalereportByDateSummeryPaymentscheam
    // business logic not yet extracted for createSalereportByDateSummeryPaymentscheam — see eir::uir's module docs
    console.warn("createSalereportByDateSummeryPaymentscheam: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
