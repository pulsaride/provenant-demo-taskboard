import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SurgeryCountReportControllerApi } from '../api/surgery-count-report-controller.api';
import { SurgeryCountReportControllerDownloadExcelWithChartRequest, SurgeryCountReportControllerDownloadPdfWithChartRequest, SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest } from '../api/models';

@Component({
  selector: 'app-surgery-count-type',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromYearStartDate" type="text" formControlName="fromYearStartDate" />
      <!-- TODO(widget-attributes): attributes bound to fromYearStartDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toYearEndDate" type="text" formControlName="toYearEndDate" />
      <!-- TODO(widget-attributes): attributes bound to toYearEndDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="surgeryCountChartType" formControlName="surgeryCountChartType">
        <option value="">Select Chart Type</option>
        <option value="bar">Bar Chart</option>
        <option value="line">Line Chart</option>
      </select>
      <input id="barChartImageBase64" type="hidden" formControlName="barChartImageBase64" />
      <input id="lineChartImageBase64" type="hidden" formControlName="lineChartImageBase64" />
      <button type="button" (click)="processSurgeryCountTypeReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadExcelWithChart()" [disabled]="submitting()">Download  </button>
      <!-- TODO(widget): p:fileDownload bound to downloadedFile not emitted: widget_not_proven -->
      <button type="button" (click)="downloadPdfWithChart()" [disabled]="submitting()"> PDF  </button>
      <!-- TODO(widget): p:fileDownload bound to downloadedFile not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to surgeryCountReportController.surgeryCountTypeList not emitted: table_attributes_unsupported (columns) -->
      <!-- TODO(widget): p:chart bound to surgeryCountBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to surgeryCountLineChartModel not emitted: widget_not_proven -->
    </form>
  `,
})
export class SurgeryCountTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromYearStartDate: [null as string | null],
    toYearEndDate: [null as string | null],
    surgeryCountChartType: [''],
    barChartImageBase64: [''],
    lineChartImageBase64: [''],
  });


  protected surgeryCountReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; surgeryCountChartType: string | null; barChartImageBase64: string | null; lineChartImageBase64: string | null; surgeryCategoryNames: string[]; totalAllSurgeryCount: number | null; surgeryCountBarChartModel: string | null; surgeryCountLineChartModel: string | null } = { fromYearStartDate: null, toYearEndDate: null, surgeryCountChartType: null, barChartImageBase64: null, lineChartImageBase64: null, surgeryCategoryNames: [], totalAllSurgeryCount: null, surgeryCountBarChartModel: null, surgeryCountLineChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly surgeryCountReportControllerApi: SurgeryCountReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.surgeryCountReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.surgeryCountReportController.fromYearStartDate = value; if (value != null) { this.form.patchValue({ fromYearStartDate: value }); } },
      error: (error: unknown) => { console.error('surgeryCountReportController.fromYearStartDate', error); },
    });
    this.surgeryCountReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.surgeryCountReportController.toYearEndDate = value; if (value != null) { this.form.patchValue({ toYearEndDate: value }); } },
      error: (error: unknown) => { console.error('surgeryCountReportController.toYearEndDate', error); },
    });
    this.surgeryCountReportControllerApi.getSurgeryCountChartType().subscribe({
      next: (value) => { this.surgeryCountReportController.surgeryCountChartType = value; if (value != null) { this.form.patchValue({ surgeryCountChartType: value }); } },
      error: (error: unknown) => { console.error('surgeryCountReportController.surgeryCountChartType', error); },
    });
    this.surgeryCountReportControllerApi.getBarChartImageBase64().subscribe({
      next: (value) => { this.surgeryCountReportController.barChartImageBase64 = value; if (value != null) { this.form.patchValue({ barChartImageBase64: value }); } },
      error: (error: unknown) => { console.error('surgeryCountReportController.barChartImageBase64', error); },
    });
    this.surgeryCountReportControllerApi.getLineChartImageBase64().subscribe({
      next: (value) => { this.surgeryCountReportController.lineChartImageBase64 = value; if (value != null) { this.form.patchValue({ lineChartImageBase64: value }); } },
      error: (error: unknown) => { console.error('surgeryCountReportController.lineChartImageBase64', error); },
    });
    this.surgeryCountReportControllerApi.getSurgeryCategoryNames().subscribe({
      next: (value) => { this.surgeryCountReportController.surgeryCategoryNames = value;  },
      error: (error: unknown) => { console.error('surgeryCountReportController.surgeryCategoryNames', error); },
    });
    this.surgeryCountReportControllerApi.getTotalAllSurgeryCount().subscribe({
      next: (value) => { this.surgeryCountReportController.totalAllSurgeryCount = value;  },
      error: (error: unknown) => { console.error('surgeryCountReportController.totalAllSurgeryCount', error); },
    });
    this.surgeryCountReportControllerApi.getSurgeryCountBarChartModel().subscribe({
      next: (value) => { this.surgeryCountReportController.surgeryCountBarChartModel = value;  },
      error: (error: unknown) => { console.error('surgeryCountReportController.surgeryCountBarChartModel', error); },
    });
    this.surgeryCountReportControllerApi.getSurgeryCountLineChartModel().subscribe({
      next: (value) => { this.surgeryCountReportController.surgeryCountLineChartModel = value;  },
      error: (error: unknown) => { console.error('surgeryCountReportController.surgeryCountLineChartModel', error); },
    });
  }

  protected processSurgeryCountTypeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { barChartImageBase64: this.form.getRawValue().barChartImageBase64, fromYearStartDate: this.form.getRawValue().fromYearStartDate, lineChartImageBase64: this.form.getRawValue().lineChartImageBase64, surgeryCountChartType: this.form.getRawValue().surgeryCountChartType, toYearEndDate: this.form.getRawValue().toYearEndDate } as unknown as SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest;
    this.surgeryCountReportControllerApi.processSurgeryCountTypeReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processSurgeryCountTypeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadExcelWithChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { barChartImageBase64: this.form.getRawValue().barChartImageBase64, fromYearStartDate: this.form.getRawValue().fromYearStartDate, lineChartImageBase64: this.form.getRawValue().lineChartImageBase64, surgeryCountChartType: this.form.getRawValue().surgeryCountChartType, toYearEndDate: this.form.getRawValue().toYearEndDate } as unknown as SurgeryCountReportControllerDownloadExcelWithChartRequest;
    this.surgeryCountReportControllerApi.downloadExcelWithChart(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadExcelWithChart', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadPdfWithChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { barChartImageBase64: this.form.getRawValue().barChartImageBase64, fromYearStartDate: this.form.getRawValue().fromYearStartDate, lineChartImageBase64: this.form.getRawValue().lineChartImageBase64, surgeryCountChartType: this.form.getRawValue().surgeryCountChartType, toYearEndDate: this.form.getRawValue().toYearEndDate } as unknown as SurgeryCountReportControllerDownloadPdfWithChartRequest;
    this.surgeryCountReportControllerApi.downloadPdfWithChart(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadPdfWithChart', error);
        this.submitting.set(false);
      },
    });
  }
}
