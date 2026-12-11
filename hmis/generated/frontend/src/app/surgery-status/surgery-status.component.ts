import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SurgeryReportControllerApi } from '../api/surgery-report-controller.api';
import { SurgeryReportControllerReportListView } from '../api/models';

@Component({
  selector: 'app-surgery-status',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:autoComplete bound to operationTheatreRoom not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to procedure not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <button type="button" (click)="processSurgeryStatusReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="downloadExcelReport()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="downloadPdfReport()" [disabled]="submitting()">PDF</button>
      <table>
        <thead>
          <tr>
            <th>SL No.</th>
            <th>MRN</th>
            <th>Patient Name</th>
            <th>Admission Date</th>
            <th>Proposed Surgery</th>
            <th>OT Room</th>
            <th>Ward</th>
            <th>Surgeon</th>
            <th>OT Status</th>
            <th>Consultant</th>
          </tr>
        </thead>
        <tbody>
          @for (c of surgeryReportController.reportList; track $index) {
            <tr>
              <td>
                  {{ $index + 1 }}
              </td>
              <td>
                  {{ c.mrn }}
              </td>
              <td>
                  {{ c.patientName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ c.procedureName }}
              </td>
              <td>
                  {{ c.otRoomName }}
              </td>
              <td>
                  {{ c.wardName }}
              </td>
              <td>
                  {{ c.surgeonName }}
              </td>
              <td>
                  {{ c.otStatus }}
              </td>
              <td>
                  <!-- TODO(ui_text): text_expression_not_carried -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class SurgeryStatusComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected surgeryReportController: { fromDate: string | null; toDate: string | null; reportList: SurgeryReportControllerReportListView[] } = { fromDate: null, toDate: null, reportList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly surgeryReportControllerApi: SurgeryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.surgeryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.surgeryReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: surgeryReportController.fromDate */ },
      error: (error: unknown) => { console.error('surgeryReportController.fromDate', error); },
    });
    this.surgeryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.surgeryReportController.toDate = value; /* TODO(read): scalar_control_not_proven: surgeryReportController.toDate */ },
      error: (error: unknown) => { console.error('surgeryReportController.toDate', error); },
    });
    this.surgeryReportControllerApi.getReportList().subscribe({
      next: (value) => { this.surgeryReportController.reportList = value;  },
      error: (error: unknown) => { console.error('surgeryReportController.reportList', error); },
    });
  }

  protected processSurgeryStatusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryReportController.processSurgeryStatusReport
    // business logic not yet extracted for processSurgeryStatusReport — see eir::uir's module docs
    console.warn("processSurgeryStatusReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcelReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryReportController.downloadExcelReport
    // business logic not yet extracted for downloadExcelReport — see eir::uir's module docs
    console.warn("downloadExcelReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadPdfReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryReportController.downloadPdfReport
    // business logic not yet extracted for downloadPdfReport — see eir::uir's module docs
    console.warn("downloadPdfReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
