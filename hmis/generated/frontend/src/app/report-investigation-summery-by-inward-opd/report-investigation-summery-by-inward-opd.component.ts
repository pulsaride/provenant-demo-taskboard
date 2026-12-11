import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryBookKeepingSummeryRowsInwardView } from '../api/models';

@Component({
  selector: 'app-report-investigation-summery-by-inward-opd',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInwardOpdFee()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRowsInward not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportInvestigationSummeryByInwardOpdComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; countTotals: number | null; totalRegentFee: number | null; bookKeepingSummeryRowsInward: BookKeepingSummeryBookKeepingSummeryRowsInwardView[] } = { fromDate: null, toDate: null, countTotals: null, totalRegentFee: null, bookKeepingSummeryRowsInward: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getFromDate().subscribe({
      next: (value) => { this.bookKeepingSummery.fromDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.fromDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.toDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getCountTotals().subscribe({
      next: (value) => { this.bookKeepingSummery.countTotals = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.countTotals', error); },
    });
    this.bookKeepingSummeryApi.getTotalRegentFee().subscribe({
      next: (value) => { this.bookKeepingSummery.totalRegentFee = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.totalRegentFee', error); },
    });
    this.bookKeepingSummeryApi.getBookKeepingSummeryRowsInward().subscribe({
      next: (value) => { this.bookKeepingSummery.bookKeepingSummeryRowsInward = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bookKeepingSummeryRowsInward', error); },
    });
  }

  protected createInwardOpdFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createInwardOpdFee
    // business logic not yet extracted for createInwardOpdFee — see eir::uir's module docs
    console.warn("createInwardOpdFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
