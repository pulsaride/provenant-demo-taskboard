import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-report-pharmacy-sale-bill-summary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processCashierPharmacySaleBillSummery()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
      <!-- TODO(widget): p:dataTable bound to billSearch.billSummeries not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ReportPharmacySaleBillSummaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billSearch: { fromDate: string | null; toDate: string | null; cashTotal: number | null; creditTotal: number | null; slipTotal: number | null; creditCardTotal: number | null; multiplePaymentsTotal: number | null; patientDepositsTotal: number | null } = { fromDate: null, toDate: null, cashTotal: null, creditTotal: null, slipTotal: null, creditCardTotal: null, multiplePaymentsTotal: null, patientDepositsTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billSearchApi.getFromDate().subscribe({
      next: (value) => { this.billSearch.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.fromDate', error); },
    });
    this.billSearchApi.getToDate().subscribe({
      next: (value) => { this.billSearch.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.toDate', error); },
    });
    this.billSearchApi.getCashTotal().subscribe({
      next: (value) => { this.billSearch.cashTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.cashTotal', error); },
    });
    this.billSearchApi.getCreditTotal().subscribe({
      next: (value) => { this.billSearch.creditTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.creditTotal', error); },
    });
    this.billSearchApi.getSlipTotal().subscribe({
      next: (value) => { this.billSearch.slipTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.slipTotal', error); },
    });
    this.billSearchApi.getCreditCardTotal().subscribe({
      next: (value) => { this.billSearch.creditCardTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.creditCardTotal', error); },
    });
    this.billSearchApi.getMultiplePaymentsTotal().subscribe({
      next: (value) => { this.billSearch.multiplePaymentsTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.multiplePaymentsTotal', error); },
    });
    this.billSearchApi.getPatientDepositsTotal().subscribe({
      next: (value) => { this.billSearch.patientDepositsTotal = value;  },
      error: (error: unknown) => { console.error('billSearch.patientDepositsTotal', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected processCashierPharmacySaleBillSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: billSearch.processCashierPharmacySaleBillSummery
    // business logic not yet extracted for processCashierPharmacySaleBillSummery — see eir::uir's module docs
    console.warn("processCashierPharmacySaleBillSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
