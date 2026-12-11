import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerBilledPaymentSummeryView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-sale-by-date-summery-payment-method',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape (rendered) -->
      <button type="button" (click)="createSalePaymentMethod()" [disabled]="submitting()">Process Accept Date</button>
      <button type="button" (click)="createSalePaymentMethodBillDate()" [disabled]="submitting()">Process Bill Date</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.billedPaymentSummery.bills not emitted: table_attributes_unsupported (column:headerText) -->
      <span>{{ displayValues.grantCashTotal }}</span>
      <span>{{ displayValues.grantCreditTotal }}</span>
      <span>{{ displayValues.grantCardTotal }}</span>
    </form>
  `,
})
export class PharmacyReportSaleByDateSummeryPaymentMethodComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; grantCashTotal: number; grantCreditTotal: number; grantCardTotal: number } = { name: '', fromDate: '', toDate: '', grantCashTotal: 0, grantCreditTotal: 0, grantCardTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; billedPaymentSummery: PharmacySaleReportControllerBilledPaymentSummeryView | null; grantCashTotal: number | null; grantCreditTotal: number | null; grantCardTotal: number | null } = { fromDate: null, toDate: null, billedPaymentSummery: null, grantCashTotal: null, grantCreditTotal: null, grantCardTotal: null };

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
    this.pharmacySaleReportControllerApi.getBilledPaymentSummery().subscribe({
      next: (value) => { this.pharmacySaleReportController.billedPaymentSummery = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billedPaymentSummery', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCashTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCashTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCashTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCreditTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCreditTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCreditTotal', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantCardTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantCardTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantCardTotal', error); },
    });
  }

  protected createSalePaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacySaleReportController.createSalePaymentMethod
    // business logic not yet extracted for createSalePaymentMethod — see eir::uir's module docs
    console.warn("createSalePaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createSalePaymentMethodBillDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacySaleReportController.createSalePaymentMethodBillDate
    // business logic not yet extracted for createSalePaymentMethodBillDate — see eir::uir's module docs
    console.warn("createSalePaymentMethodBillDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
