import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { InwardReportControllerSurgeryCountSurgeryWiseListView } from '../api/models';

@Component({
  selector: 'app-surgery-wise-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processSurgeryCountSurgeryWiseReport()" data-legacy-body>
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
      <input id="fromYearStartDate" type="text" formControlName="fromYearStartDate" />
      <!-- TODO(widget-attributes): attributes bound to fromYearStartDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toYearEndDate" type="text" formControlName="toYearEndDate" />
      <!-- TODO(widget-attributes): attributes bound to toYearEndDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to surgeryItem not emitted: entity_converter_not_proven:converter_attribute (converter, dropdown) -->
      <!-- TODO(widget): p:autoComplete bound to surgeryType not emitted: entity_converter_not_proven:converter_attribute (converter, dropdown) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="">Select Chart Type</option>
        <option value="bar">Bar Chart</option>
        <option value="line">Line Chart</option>
      </select>
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.surgeryCountSurgeryWiseList not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:chart bound to surgeryWiseBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to surgeryWiseLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event= update=chartPanel) bound to reportType: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class SurgeryWiseCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromYearStartDate: [null as string | null],
    toYearEndDate: [null as string | null],
    reportType: [''],
  });


  protected inwardReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; reportType: string | null; surgeryWiseBarChartModel: string | null; surgeryWiseLineChartModel: string | null; surgeryCountSurgeryWiseList: InwardReportControllerSurgeryCountSurgeryWiseListView[] } = { fromYearStartDate: null, toYearEndDate: null, reportType: null, surgeryWiseBarChartModel: null, surgeryWiseLineChartModel: null, surgeryCountSurgeryWiseList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.inwardReportController.fromYearStartDate = value; if (value != null) { this.form.patchValue({ fromYearStartDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value; if (value != null) { this.form.patchValue({ toYearEndDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.toYearEndDate', error); },
    });
    this.inwardReportControllerApi.getReportType().subscribe({
      next: (value) => { this.inwardReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.reportType', error); },
    });
    this.inwardReportControllerApi.getSurgeryWiseBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.surgeryWiseBarChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.surgeryWiseBarChartModel', error); },
    });
    this.inwardReportControllerApi.getSurgeryWiseLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.surgeryWiseLineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.surgeryWiseLineChartModel', error); },
    });
    this.inwardReportControllerApi.getSurgeryCountSurgeryWiseList().subscribe({
      next: (value) => { this.inwardReportController.surgeryCountSurgeryWiseList = value;  },
      error: (error: unknown) => { console.error('inwardReportController.surgeryCountSurgeryWiseList', error); },
    });
  }

  protected processSurgeryCountSurgeryWiseReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.processSurgeryCountSurgeryWiseReport
    // business logic not yet extracted for processSurgeryCountSurgeryWiseReport — see eir::uir's module docs
    console.warn("processSurgeryCountSurgeryWiseReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
