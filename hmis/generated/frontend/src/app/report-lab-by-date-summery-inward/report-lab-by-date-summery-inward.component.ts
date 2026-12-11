import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { BookKeepingSummeryBksrView, PharmacySaleReportControllerBilledSummeryView } from '../api/models';

@Component({
  selector: 'app-report-lab-by-date-summery-inward',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createLabSummeryInward()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.billedSummery.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <span>{{ displayValues.hosFee }}</span>
      <span>{{ displayValues.reagentFee }}</span>
      <span>{{ displayValues.proFee }}</span>
    </form>
  `,
})
export class ReportLabByDateSummeryInwardComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; hosFee: number; reagentFee: number; proFee: number } = { fromDate: '', toDate: '', hosFee: 0, reagentFee: 0, proFee: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; bksr: BookKeepingSummeryBksrView | null } = { fromDate: null, toDate: null, bksr: null };

  protected pharmacySaleReportController: { billedSummery: PharmacySaleReportControllerBilledSummeryView | null } = { billedSummery: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getFromDate().subscribe({
      next: (value) => { this.bookKeepingSummery.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getBksr().subscribe({
      next: (value) => { this.bookKeepingSummery.bksr = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bksr', error); },
    });
    this.pharmacySaleReportControllerApi.getBilledSummery().subscribe({
      next: (value) => { this.pharmacySaleReportController.billedSummery = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billedSummery', error); },
    });
  }

  protected createLabSummeryInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: bookKeepingSummery.createLabSummeryInward
    // business logic not yet extracted for createLabSummeryInward — see eir::uir's module docs
    console.warn("createLabSummeryInward: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
