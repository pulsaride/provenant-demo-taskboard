import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SurgeryReportControllerApi } from '../api/surgery-report-controller.api';

@Component({
  selector: 'app-ot-room-wise-surgery-count',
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
      <!-- TODO(widget): p:datePicker bound to fromYearDate not emitted: widget_type_unproven (child:f:convertDateTime, inputStyleClass, monthNavigator, showTime, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toYearDate not emitted: widget_type_unproven (child:f:convertDateTime, inputStyleClass, monthNavigator, showTime, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="otRoomChartType" formControlName="otRoomChartType">
        <option value="">Select Chart Type</option>
        <option value="bar">Bar Chart</option>
        <option value="line">Line Chart</option>
      </select>
      <button type="button" (click)="processOtRoomWiseSurgeryCountReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadOtRoomWiseExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="downloadOtRoomWisePdf()" [disabled]="submitting()">PDF</button>
      <input id="otRoomBarChartImage" type="hidden" formControlName="otRoomBarChartImage" />
      <input id="otRoomLineChartImage" type="hidden" formControlName="otRoomLineChartImage" />
      <span>{{ displayValues.otRoomPeriodLabel }}</span>
      <!-- TODO(widget): p:dataTable bound to surgeryReportController.otRoomWiseList not emitted: table_attributes_unsupported (column:rendered, columnGroup) -->
      <!-- TODO(widget): p:chart bound to otRoomBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to otRoomLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to otRoomBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to otRoomLineChartModel not emitted: widget_not_proven -->
    </form>
  `,
})
export class OtRoomWiseSurgeryCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { otRoomPeriodLabel: string } = { otRoomPeriodLabel: '' };
  protected readonly form = this.fb.nonNullable.group({
    otRoomChartType: [''],
    otRoomBarChartImage: [''],
    otRoomLineChartImage: [''],
  });


  protected surgeryReportController: { fromYearDate: string | null; toYearDate: string | null; otRoomChartType: string | null; otRoomBarChartImage: string | null; otRoomLineChartImage: string | null; otRoomGrandTotal: number | null; otRoomBarChartModel: string | null; otRoomLineChartModel: string | null } = { fromYearDate: null, toYearDate: null, otRoomChartType: null, otRoomBarChartImage: null, otRoomLineChartImage: null, otRoomGrandTotal: null, otRoomBarChartModel: null, otRoomLineChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly surgeryReportControllerApi: SurgeryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.surgeryReportControllerApi.getFromYearDate().subscribe({
      next: (value) => { this.surgeryReportController.fromYearDate = value; /* TODO(read): scalar_control_not_proven: surgeryReportController.fromYearDate */ },
      error: (error: unknown) => { console.error('surgeryReportController.fromYearDate', error); },
    });
    this.surgeryReportControllerApi.getToYearDate().subscribe({
      next: (value) => { this.surgeryReportController.toYearDate = value; /* TODO(read): scalar_control_not_proven: surgeryReportController.toYearDate */ },
      error: (error: unknown) => { console.error('surgeryReportController.toYearDate', error); },
    });
    this.surgeryReportControllerApi.getOtRoomChartType().subscribe({
      next: (value) => { this.surgeryReportController.otRoomChartType = value; if (value != null) { this.form.patchValue({ otRoomChartType: value }); } },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomChartType', error); },
    });
    this.surgeryReportControllerApi.getOtRoomBarChartImage().subscribe({
      next: (value) => { this.surgeryReportController.otRoomBarChartImage = value; if (value != null) { this.form.patchValue({ otRoomBarChartImage: value }); } },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomBarChartImage', error); },
    });
    this.surgeryReportControllerApi.getOtRoomLineChartImage().subscribe({
      next: (value) => { this.surgeryReportController.otRoomLineChartImage = value; if (value != null) { this.form.patchValue({ otRoomLineChartImage: value }); } },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomLineChartImage', error); },
    });
    this.surgeryReportControllerApi.getOtRoomGrandTotal().subscribe({
      next: (value) => { this.surgeryReportController.otRoomGrandTotal = value;  },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomGrandTotal', error); },
    });
    this.surgeryReportControllerApi.getOtRoomBarChartModel().subscribe({
      next: (value) => { this.surgeryReportController.otRoomBarChartModel = value;  },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomBarChartModel', error); },
    });
    this.surgeryReportControllerApi.getOtRoomLineChartModel().subscribe({
      next: (value) => { this.surgeryReportController.otRoomLineChartModel = value;  },
      error: (error: unknown) => { console.error('surgeryReportController.otRoomLineChartModel', error); },
    });
  }

  protected processOtRoomWiseSurgeryCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearDate:widget_type_unproven: surgeryReportController.processOtRoomWiseSurgeryCountReport
    // business logic not yet extracted for processOtRoomWiseSurgeryCountReport — see eir::uir's module docs
    console.warn("processOtRoomWiseSurgeryCountReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadOtRoomWiseExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearDate:widget_type_unproven: surgeryReportController.downloadOtRoomWiseExcel
    // business logic not yet extracted for downloadOtRoomWiseExcel — see eir::uir's module docs
    console.warn("downloadOtRoomWiseExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadOtRoomWisePdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearDate:widget_type_unproven: surgeryReportController.downloadOtRoomWisePdf
    // business logic not yet extracted for downloadOtRoomWisePdf — see eir::uir's module docs
    console.warn("downloadOtRoomWisePdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
