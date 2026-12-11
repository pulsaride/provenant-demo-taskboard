import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-surgery-count-doctor-wise',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <select id="currentSpeciality" formControlName="currentSpeciality">
        <option [ngValue]="null">Select Speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <button type="button" (click)="processSurgeryCountDoctorWiseReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="downloadSurgeryCountDoctorWiseExcel()" [disabled]="submitting()">Download </button>
      <button type="button" (click)="downloadSurgeryCountDoctorWisePdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.billList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:chart bound to specialtyLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to specialtyBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to lineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to barChartModel not emitted: widget_not_proven -->
      <button type="button" routerLink="/surgery-count-doctor-wise-print">surgery-count-doctor-wise-print</button>
    </form>
  `,
})
export class SurgeryCountDoctorWiseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromYearStartDate: [null as string | null],
    toYearEndDate: [null as string | null],
    currentSpeciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inwardReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; specialtyLineChartModel: string | null; specialtyBarChartModel: string | null; lineChartModel: string | null; barChartModel: string | null } = { fromYearStartDate: null, toYearEndDate: null, specialtyLineChartModel: null, specialtyBarChartModel: null, lineChartModel: null, barChartModel: null };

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
    this.inwardReportControllerApi.getSpecialtyLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyLineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyLineChartModel', error); },
    });
    this.inwardReportControllerApi.getSpecialtyBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.specialtyBarChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.specialtyBarChartModel', error); },
    });
    this.inwardReportControllerApi.getLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.lineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.lineChartModel', error); },
    });
    this.inwardReportControllerApi.getBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.barChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.barChartModel', error); },
    });
  }

  protected processSurgeryCountDoctorWiseReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inwardReportController.processSurgeryCountDoctorWiseReport
    // business logic not yet extracted for processSurgeryCountDoctorWiseReport — see eir::uir's module docs
    console.warn("processSurgeryCountDoctorWiseReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadSurgeryCountDoctorWiseExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inwardReportController.downloadSurgeryCountDoctorWiseExcel
    // business logic not yet extracted for downloadSurgeryCountDoctorWiseExcel — see eir::uir's module docs
    console.warn("downloadSurgeryCountDoctorWiseExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadSurgeryCountDoctorWisePdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inwardReportController.downloadSurgeryCountDoctorWisePdf
    // business logic not yet extracted for downloadSurgeryCountDoctorWisePdf — see eir::uir's module docs
    console.warn("downloadSurgeryCountDoctorWisePdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
