import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReport1Api } from '../api/common-report1.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { CommonReport1CreateOpdBillListRequest } from '../api/models';

@Component({
  selector: 'app-report-opd-bill-payment-sheame',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createOpdBillList()" data-legacy-body>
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
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select Discount Scheme</option>
        @for (item of paymentSchemesForOPDOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Search </button>
      <!-- TODO(widget): p:dataTable bound to commonReport1.biledBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to commonReport1.cancelBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to commonReport1.refundBills not emitted: table_attributes_unsupported (column:rendered) -->
    </form>
  `,
})
export class ReportOpdBillPaymentSheameComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentSchemesForOPDOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport1: { fromDate: string | null; toDate: string | null; biledBillsTotal: number | null; cancelBillsTotal: number | null; refundBillsTotal: number | null } = { fromDate: null, toDate: null, biledBillsTotal: null, cancelBillsTotal: null, refundBillsTotal: null };

  protected paymentSchemeController: { paymentSchemesForOPD: Record<string, string>[] } = { paymentSchemesForOPD: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReport1Api: CommonReport1Api,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportCashier/report_opd_bill_payment_sheame.xhtml@731)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForOPD = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD', error); },
    });
    this.commonReport1Api.getFromDate().subscribe({
      next: (value) => { this.commonReport1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.fromDate', error); },
    });
    this.commonReport1Api.getToDate().subscribe({
      next: (value) => { this.commonReport1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.toDate', error); },
    });
    this.commonReport1Api.getBiledBillsTotal().subscribe({
      next: (value) => { this.commonReport1.biledBillsTotal = value;  },
      error: (error: unknown) => { console.error('commonReport1.biledBillsTotal', error); },
    });
    this.commonReport1Api.getCancelBillsTotal().subscribe({
      next: (value) => { this.commonReport1.cancelBillsTotal = value;  },
      error: (error: unknown) => { console.error('commonReport1.cancelBillsTotal', error); },
    });
    this.commonReport1Api.getRefundBillsTotal().subscribe({
      next: (value) => { this.commonReport1.refundBillsTotal = value;  },
      error: (error: unknown) => { console.error('commonReport1.refundBillsTotal', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemesForOPDOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD items', error); },
    });
  }

  protected createOpdBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, paymentScheme: this.form.getRawValue().paymentScheme, toDate: this.form.getRawValue().toDate } as unknown as CommonReport1CreateOpdBillListRequest;
    this.commonReport1Api.createOpdBillList(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createOpdBillList', error);
        this.submitting.set(false);
      },
    });
  }
}
