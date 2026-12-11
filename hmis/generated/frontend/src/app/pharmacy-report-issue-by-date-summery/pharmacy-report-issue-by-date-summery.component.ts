import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerBilledSummeryView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-issue-by-date-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createIssueReportByDate()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to toDepartment not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.billedSummery.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <span>{{ displayValues.grantNetTotal }}</span>
    </form>
  `,
})
export class PharmacyReportIssueByDateSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; grantNetTotal: number } = { name: '', fromDate: '', toDate: '', grantNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; billedSummery: PharmacySaleReportControllerBilledSummeryView | null; grantNetTotal: number | null } = { fromDate: null, toDate: null, billedSummery: null, grantNetTotal: null };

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
    this.pharmacySaleReportControllerApi.getBilledSummery().subscribe({
      next: (value) => { this.pharmacySaleReportController.billedSummery = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billedSummery', error); },
    });
    this.pharmacySaleReportControllerApi.getGrantNetTotal().subscribe({
      next: (value) => { this.pharmacySaleReportController.grantNetTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.grantNetTotal', error); },
    });
  }

  protected createIssueReportByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySaleReportController.createIssueReportByDate
    // business logic not yet extracted for createIssueReportByDate — see eir::uir's module docs
    console.warn("createIssueReportByDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
