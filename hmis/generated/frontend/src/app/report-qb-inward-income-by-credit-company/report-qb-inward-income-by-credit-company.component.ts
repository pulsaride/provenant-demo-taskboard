import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { QuickBookReportControllerApi } from '../api/quick-book-report-controller.api';
import { QuickBookReportControllerQuickBookFormatsView } from '../api/models';

@Component({
  selector: 'app-report-qb-inward-income-by-credit-company',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createQBFormatInwardIncome()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: validation_message:requiredMessage -->
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:dataTable bound to quickBookReportController.quickBookFormats not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class ReportQbInwardIncomeByCreditCompanyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
  });


  protected quickBookReportController: { fromDate: string | null; toDate: string | null; quickBookFormats: QuickBookReportControllerQuickBookFormatsView[] } = { fromDate: null, toDate: null, quickBookFormats: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly quickBookReportControllerApi: QuickBookReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.quickBookReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.quickBookReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: quickBookReportController.fromDate */ },
      error: (error: unknown) => { console.error('quickBookReportController.fromDate', error); },
    });
    this.quickBookReportControllerApi.getToDate().subscribe({
      next: (value) => { this.quickBookReportController.toDate = value; /* TODO(read): scalar_control_not_proven: quickBookReportController.toDate */ },
      error: (error: unknown) => { console.error('quickBookReportController.toDate', error); },
    });
    this.quickBookReportControllerApi.getQuickBookFormats().subscribe({
      next: (value) => { this.quickBookReportController.quickBookFormats = value;  },
      error: (error: unknown) => { console.error('quickBookReportController.quickBookFormats', error); },
    });
  }

  protected createQBFormatInwardIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: quickBookReportController.createQBFormatInwardIncome
    // business logic not yet extracted for createQBFormatInwardIncome — see eir::uir's module docs
    console.warn("createQBFormatInwardIncome: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
