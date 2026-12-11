import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MdReportControllerApi } from '../api/md-report-controller.api';

@Component({
  selector: 'app-report-md-opd-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" (change)="ajax_fromDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" (change)="ajax_toDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:dataTable bound to mdReportController.bills not emitted: table_attributes_unsupported (column:filterStyleClass, columnGroup, filteredValue) -->
    </form>
  `,
})
export class ReportMdOpdBillComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected mdReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly mdReportControllerApi: MdReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.mdReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdReportController.fromDate', error); },
    });
    this.mdReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdReportController.toDate', error); },
    });
  }

  protected ajax_fromDate_dateSelect(): void {
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdReportController.makeBillNull
  }

  protected ajax_toDate_dateSelect(): void {
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdReportController.makeBillNull
  }
}
