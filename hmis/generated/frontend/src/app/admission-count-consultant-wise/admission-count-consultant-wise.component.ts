import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-admission-count-consultant-wise',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAdmissionCountConsultantWiseReport()" data-legacy-body>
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
      <input id="specialtyLineChartImage" type="hidden" formControlName="specialtyLineChartImage" />
      <input id="specialtyBarChartImage" type="hidden" formControlName="specialtyBarChartImage" />
      <input id="doctorLineChartImage" type="hidden" formControlName="doctorLineChartImage" />
      <input id="doctorBarChartImage" type="hidden" formControlName="doctorBarChartImage" />
      <!-- TODO(widget): p:datePicker bound to fromYearStartDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toYearEndDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentSpeciality" formControlName="currentSpeciality">
        <option [ngValue]="null">Select Speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:fileDownload bound to admissionCountExcelWithCharts not emitted: widget_not_proven -->
      <!-- TODO(widget): p:fileDownload bound to admissionCountPdf not emitted: widget_not_proven -->
      <span>{{ displayValues.fromYearStartDate }}</span>
      <span>{{ displayValues.toYearEndDate }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.list not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromYearStartDate }}</span>
      <span>{{ displayValues.toYearEndDate }}</span>
      <!-- TODO(widget): p:chart bound to specialtyLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to specialtyBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to lineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to barChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to specialtyLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to specialtyBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to lineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to barChartModel not emitted: widget_not_proven -->
      <button type="button" routerLink="/admission-count-consultant-wise-print">admission-count-consultant-wise-print</button>
    </form>
  `,
})
export class AdmissionCountConsultantWiseComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromYearStartDate: string; toYearEndDate: string } = { fromYearStartDate: '', toYearEndDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    specialtyLineChartImage: [''],
    specialtyBarChartImage: [''],
    doctorLineChartImage: [''],
    doctorBarChartImage: [''],
    currentSpeciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inwardReportController: { specialtyLineChartImage: string | null; specialtyBarChartImage: string | null; doctorLineChartImage: string | null; doctorBarChartImage: string | null; fromYearStartDate: string | null; toYearEndDate: string | null; specialtyLineChartModel: string | null; specialtyBarChartModel: string | null; lineChartModel: string | null; barChartModel: string | null } = { specialtyLineChartImage: null, specialtyBarChartImage: null, doctorLineChartImage: null, doctorBarChartImage: null, fromYearStartDate: null, toYearEndDate: null, specialtyLineChartModel: null, specialtyBarChartModel: null, lineChartModel: null, barChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getSpecialtyLineChartImage().subscribe({
      next: (value) => { this.inwardReportController.specialtyLineChartImage = value; if (value != null) { this.form.patchValue({ specialtyLineChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.specialtyLineChartImage', error); },
    });
    this.inwardReportControllerApi.getSpecialtyBarChartImage().subscribe({
      next: (value) => { this.inwardReportController.specialtyBarChartImage = value; if (value != null) { this.form.patchValue({ specialtyBarChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.specialtyBarChartImage', error); },
    });
    this.inwardReportControllerApi.getDoctorLineChartImage().subscribe({
      next: (value) => { this.inwardReportController.doctorLineChartImage = value; if (value != null) { this.form.patchValue({ doctorLineChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.doctorLineChartImage', error); },
    });
    this.inwardReportControllerApi.getDoctorBarChartImage().subscribe({
      next: (value) => { this.inwardReportController.doctorBarChartImage = value; if (value != null) { this.form.patchValue({ doctorBarChartImage: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.doctorBarChartImage', error); },
    });
    this.inwardReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.inwardReportController.fromYearStartDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromYearStartDate */ },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toYearEndDate */ },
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

  protected processAdmissionCountConsultantWiseReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearStartDate:widget_type_unproven: inwardReportController.processAdmissionCountConsultantWiseReport
    // business logic not yet extracted for processAdmissionCountConsultantWiseReport — see eir::uir's module docs
    console.warn("processAdmissionCountConsultantWiseReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
