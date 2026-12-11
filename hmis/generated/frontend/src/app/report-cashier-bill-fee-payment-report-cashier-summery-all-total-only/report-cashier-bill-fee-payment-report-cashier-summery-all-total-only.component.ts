import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OpdPreBillReportControllerApi } from '../api/opd-pre-bill-report-controller.api';
import { OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest } from '../api/models';

@Component({
  selector: 'app-report-cashier-bill-fee-payment-report-cashier-summery-all-total-only',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCashierTableByAllUserPaymentSummery()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to opdPreBillReportController.webUserBillsTotals not emitted: table_attributes_unsupported (columnGroup, subTable) -->
    </form>
  `,
})
export class ReportCashierBillFeePaymentReportCashierSummeryAllTotalOnlyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected opdPreBillReportController: { fromDate: string | null; toDate: string | null; finalCashTot: number | null; finalCreditTot: number | null; finalCardTot: number | null; finalChequeTot: number | null; finalSlipTot: number | null } = { fromDate: null, toDate: null, finalCashTot: null, finalCreditTot: null, finalCardTot: null, finalChequeTot: null, finalSlipTot: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly opdPreBillReportControllerApi: OpdPreBillReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdPreBillReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdPreBillReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('opdPreBillReportController.fromDate', error); },
    });
    this.opdPreBillReportControllerApi.getToDate().subscribe({
      next: (value) => { this.opdPreBillReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('opdPreBillReportController.toDate', error); },
    });
    this.opdPreBillReportControllerApi.getFinalCashTot().subscribe({
      next: (value) => { this.opdPreBillReportController.finalCashTot = value;  },
      error: (error: unknown) => { console.error('opdPreBillReportController.finalCashTot', error); },
    });
    this.opdPreBillReportControllerApi.getFinalCreditTot().subscribe({
      next: (value) => { this.opdPreBillReportController.finalCreditTot = value;  },
      error: (error: unknown) => { console.error('opdPreBillReportController.finalCreditTot', error); },
    });
    this.opdPreBillReportControllerApi.getFinalCardTot().subscribe({
      next: (value) => { this.opdPreBillReportController.finalCardTot = value;  },
      error: (error: unknown) => { console.error('opdPreBillReportController.finalCardTot', error); },
    });
    this.opdPreBillReportControllerApi.getFinalChequeTot().subscribe({
      next: (value) => { this.opdPreBillReportController.finalChequeTot = value;  },
      error: (error: unknown) => { console.error('opdPreBillReportController.finalChequeTot', error); },
    });
    this.opdPreBillReportControllerApi.getFinalSlipTot().subscribe({
      next: (value) => { this.opdPreBillReportController.finalSlipTot = value;  },
      error: (error: unknown) => { console.error('opdPreBillReportController.finalSlipTot', error); },
    });
  }

  protected createCashierTableByAllUserPaymentSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest;
    this.opdPreBillReportControllerApi.createCashierTableByAllUserPaymentSummery(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createCashierTableByAllUserPaymentSummery', error);
        this.submitting.set(false);
      },
    });
  }
}
