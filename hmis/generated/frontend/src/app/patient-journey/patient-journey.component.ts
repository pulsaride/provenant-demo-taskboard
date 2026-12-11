import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportControllerPatientJourneyRowsView } from '../api/models';

@Component({
  selector: 'app-patient-journey',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
      <!-- TODO(widget): p:autoComplete bound to patient not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <button type="button" (click)="processPatientJourney()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportPatientJourneyReportToPDF()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to reportController.patientJourneyRows not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class PatientJourneyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportController: { fromDate: string | null; toDate: string | null; patientJourneyRows: ReportControllerPatientJourneyRowsView[] } = { fromDate: null, toDate: null, patientJourneyRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getPatientJourneyRows().subscribe({
      next: (value) => { this.reportController.patientJourneyRows = value;  },
      error: (error: unknown) => { console.error('reportController.patientJourneyRows', error); },
    });
  }

  protected processPatientJourney(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processPatientJourney
    // business logic not yet extracted for processPatientJourney — see eir::uir's module docs
    console.warn("processPatientJourney: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPatientJourneyReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportPatientJourneyReportToPDF
    // business logic not yet extracted for exportPatientJourneyReportToPDF — see eir::uir's module docs
    console.warn("exportPatientJourneyReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
