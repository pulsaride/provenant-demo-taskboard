import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { InwardReportControllerTotalValuesSpcDocIncomeView } from '../api/models';

@Component({
  selector: 'app-specility-doctor-wise-income-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processSpecialtyDoctorWiseIncomeReport()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromYearStartDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toYearEndDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentDoctor" formControlName="currentDoctor">
        <option [ngValue]="null">All Doctors</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentDoctor not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentDoctor" formControlName="currentDoctor">
        <option [ngValue]="null">All Doctors</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentDoctor not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentSpeciality" formControlName="currentSpeciality">
        <option [ngValue]="null">All Specialty</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentSpeciality not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="byDoctor" formControlName="byDoctor">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to byDoctor not reproduced: filter -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.spcDocIncomeBillList not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.spcDocIncomeBillList not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" routerLink="/specialty-doctor-wise-income-report-print">specialty-doctor-wise-income-report-print</button>
      <!-- TODO(p:ajax event=change process=&#64;this update=doctor) bound to currentSpeciality: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class SpecilityDoctorWiseIncomeReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    currentDoctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    currentSpeciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    byDoctor: [false],
  });


  protected inwardReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; byDoctor: boolean | null; totalValuesSpcDocIncome: InwardReportControllerTotalValuesSpcDocIncomeView | null } = { fromYearStartDate: null, toYearEndDate: null, byDoctor: null, totalValuesSpcDocIncome: null };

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
      next: (value) => { this.inwardReportController.fromYearStartDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromYearStartDate */ },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toYearEndDate */ },
      error: (error: unknown) => { console.error('inwardReportController.toYearEndDate', error); },
    });
    this.inwardReportControllerApi.getByDoctor().subscribe({
      next: (value) => { this.inwardReportController.byDoctor = value; /* TODO(read): scalar_control_not_proven: inwardReportController.byDoctor */ },
      error: (error: unknown) => { console.error('inwardReportController.byDoctor', error); },
    });
    this.inwardReportControllerApi.getTotalValuesSpcDocIncome().subscribe({
      next: (value) => { this.inwardReportController.totalValuesSpcDocIncome = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalValuesSpcDocIncome', error); },
    });
  }

  protected processSpecialtyDoctorWiseIncomeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearStartDate:widget_type_unproven: inwardReportController.processSpecialtyDoctorWiseIncomeReport
    // business logic not yet extracted for processSpecialtyDoctorWiseIncomeReport — see eir::uir's module docs
    console.warn("processSpecialtyDoctorWiseIncomeReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
