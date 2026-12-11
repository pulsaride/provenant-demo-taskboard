import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportDashboardControllerApi } from '../api/inward-report-dashboard-controller.api';
import { InwardReportDashboardControllerBedOccupancySummaryView } from '../api/models';

@Component({
  selector: 'app-bed-occupency-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processBedOccupancy()" data-legacy-body>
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
      <label class="mx-3">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <label class="mx-3">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportDashboardController.bedOccupancySummary not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class BedOccupencyDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportDashboardController: { fromDate: string | null; toDate: string | null; bedOccupancySummary: InwardReportDashboardControllerBedOccupancySummaryView[] } = { fromDate: null, toDate: null, bedOccupancySummary: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportDashboardControllerApi: InwardReportDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportDashboardControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportDashboardController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportDashboardController.fromDate */ },
      error: (error: unknown) => { console.error('inwardReportDashboardController.fromDate', error); },
    });
    this.inwardReportDashboardControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportDashboardController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardReportDashboardController.toDate */ },
      error: (error: unknown) => { console.error('inwardReportDashboardController.toDate', error); },
    });
    this.inwardReportDashboardControllerApi.getBedOccupancySummary().subscribe({
      next: (value) => { this.inwardReportDashboardController.bedOccupancySummary = value;  },
      error: (error: unknown) => { console.error('inwardReportDashboardController.bedOccupancySummary', error); },
    });
  }

  protected processBedOccupancy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportDashboardController.processBedOccupancy
    // business logic not yet extracted for processBedOccupancy — see eir::uir's module docs
    console.warn("processBedOccupancy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
