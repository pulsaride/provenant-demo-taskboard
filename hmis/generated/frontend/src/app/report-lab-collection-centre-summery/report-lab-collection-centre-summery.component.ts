import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportCreateCollectingCenterSummeryTableRequest } from '../api/models';

@Component({
  selector: 'app-report-lab-collection-centre-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCollectingCenterSummeryTable()" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to commonReport.collectingCenteRows not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
    </form>
  `,
})
export class ReportLabCollectionCentreSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; totalCC: number | null; totalHos: number | null; totalVat: number | null; total: number | null } = { fromDate: null, toDate: null, totalCC: null, totalHos: null, totalVat: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportLab/report_lab_collection_centre_summery.xhtml@2073)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getTotalCC().subscribe({
      next: (value) => { this.commonReport.totalCC = value;  },
      error: (error: unknown) => { console.error('commonReport.totalCC', error); },
    });
    this.commonReportApi.getTotalHos().subscribe({
      next: (value) => { this.commonReport.totalHos = value;  },
      error: (error: unknown) => { console.error('commonReport.totalHos', error); },
    });
    this.commonReportApi.getTotalVat().subscribe({
      next: (value) => { this.commonReport.totalVat = value;  },
      error: (error: unknown) => { console.error('commonReport.totalVat', error); },
    });
    this.commonReportApi.getTotal().subscribe({
      next: (value) => { this.commonReport.total = value;  },
      error: (error: unknown) => { console.error('commonReport.total', error); },
    });
  }

  protected createCollectingCenterSummeryTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CommonReportCreateCollectingCenterSummeryTableRequest;
    this.commonReportApi.createCollectingCenterSummeryTable(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createCollectingCenterSummeryTable', error);
        this.submitting.set(false);
      },
    });
  }
}
