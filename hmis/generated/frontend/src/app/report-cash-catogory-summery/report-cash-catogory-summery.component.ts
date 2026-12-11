import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';

@Component({
  selector: 'app-report-cash-catogory-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCashCategorySummery()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="byDate" type="checkbox" formControlName="byDate" />
      <!-- TODO(widget-attributes): attributes bound to byDate not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withOutPro" type="checkbox" formControlName="withOutPro" />
      <!-- TODO(widget-attributes): attributes bound to withOutPro not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRowsOpd not emitted: table_attributes_unsupported (column:headerText, columns) -->
    </form>
  `,
})
export class ReportCashCatogorySummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
    byDate: [false],
    withOutPro: [false],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; byDate: boolean | null; withOutPro: boolean | null } = { fromDate: null, toDate: null, byDate: null, withOutPro: null };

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
    this.bookKeepingSummeryApi.getByDate().subscribe({
      next: (value) => { this.bookKeepingSummery.byDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.byDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.byDate', error); },
    });
    this.bookKeepingSummeryApi.getWithOutPro().subscribe({
      next: (value) => { this.bookKeepingSummery.withOutPro = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.withOutPro */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.withOutPro', error); },
    });
  }

  protected createCashCategorySummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createCashCategorySummery
    // business logic not yet extracted for createCashCategorySummery — see eir::uir's module docs
    console.warn("createCashCategorySummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
