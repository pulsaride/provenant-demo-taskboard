import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryBookKeepingSummeryRowsView } from '../api/models';

@Component({
  selector: 'app-report-investigation-summery-by-inward',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInwardFee()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRows not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportInvestigationSummeryByInwardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    institution: ['', [Validators.required]],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; totalRegentFee: number | null; bookKeepingSummeryRows: BookKeepingSummeryBookKeepingSummeryRowsView[] } = { fromDate: null, toDate: null, totalRegentFee: null, bookKeepingSummeryRows: [] };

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
      next: (value) => { this.bookKeepingSummery.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.toDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getTotalRegentFee().subscribe({
      next: (value) => { this.bookKeepingSummery.totalRegentFee = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.totalRegentFee', error); },
    });
    this.bookKeepingSummeryApi.getBookKeepingSummeryRows().subscribe({
      next: (value) => { this.bookKeepingSummery.bookKeepingSummeryRows = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bookKeepingSummeryRows', error); },
    });
  }

  protected createInwardFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:toDate:widget_type_unproven: bookKeepingSummery.createInwardFee
    // business logic not yet extracted for createInwardFee — see eir::uir's module docs
    console.warn("createInwardFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
