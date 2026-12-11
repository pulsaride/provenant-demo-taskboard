import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportLogControllerApi } from '../api/report-log-controller.api';

@Component({
  selector: 'app-report-analytics',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllAnalytics()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <button type="submit" [disabled]="submitting()">Generate Analytics</button>
      <!-- TODO(widget): p:dataTable bound to reportLogController.mostUsedReports not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to reportLogController.heaviestReports not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to reportLogController.failedReports not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class ReportAnalyticsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportLogController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportLogControllerApi: ReportLogControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportLogControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportLogController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportLogController.fromDate */ },
      error: (error: unknown) => { console.error('reportLogController.fromDate', error); },
    });
    this.reportLogControllerApi.getToDate().subscribe({
      next: (value) => { this.reportLogController.toDate = value; /* TODO(read): scalar_control_not_proven: reportLogController.toDate */ },
      error: (error: unknown) => { console.error('reportLogController.toDate', error); },
    });
  }

  protected fillAllAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportLogController.fillAllAnalytics
    // business logic not yet extracted for fillAllAnalytics — see eir::uir's module docs
    console.warn("fillAllAnalytics: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
