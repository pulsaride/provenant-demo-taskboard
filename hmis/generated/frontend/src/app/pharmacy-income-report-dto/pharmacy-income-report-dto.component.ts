import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';

@Component({
  selector: 'app-pharmacy-income-report-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:selectOneMenu bound to institution not emitted: converter_custom (converter) -->
      <!-- TODO(widget): p:selectOneMenu bound to department not emitted: converter_custom (converter) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.pharmacyIncomeReportDtos not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pharmacySummaryReportController.generatePharmacyIncomeReportDto: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyIncomeReportDtoComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySummaryReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySummaryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.fromDate', error); },
    });
    this.pharmacySummaryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.toDate', error); },
    });
  }
}
