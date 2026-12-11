import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportControllerPrescriptionSummaryReportRowsView } from '../api/models';

@Component({
  selector: 'app-prescription-summary-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processPresciptionSummeryReport()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Prescription Count</th>
            <th>Prescription Value</th>
          </tr>
        </thead>
        <tbody>
          @for (doc of pageOf(reportController.prescriptionSummaryReportRows, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
      <!-- TODO(widget): call bound to reportController.navigateToPrescriptionListFromPrescriptionSummery not emitted: endpoint_not_available -->
                  {{ doc.doctorName }}
              </td>
              <td>
                  {{ doc.prescriptionCount }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(reportController.prescriptionSummaryReportRows, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(reportController.prescriptionSummaryReportRows, tableSize1()))"></button>
        @for (n of pageNumbers(reportController.prescriptionSummaryReportRows, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(reportController.prescriptionSummaryReportRows, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(reportController.prescriptionSummaryReportRows, tableSize1()) - 1, pageCount(reportController.prescriptionSummaryReportRows, tableSize1()))"></button>
      </nav>
    </form>
  `,
})
export class PrescriptionSummaryReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; prescriptionSummaryReportRows: ReportControllerPrescriptionSummaryReportRowsView[] } = { fromDate: null, toDate: null, prescriptionSummaryReportRows: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPrescriptionListFromPrescriptionSummery(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/prescription_summary_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getPrescriptionSummaryReportRows().subscribe({
      next: (value) => { this.reportController.prescriptionSummaryReportRows = value;  },
      error: (error: unknown) => { console.error('reportController.prescriptionSummaryReportRows', error); },
    });
  }

  protected processPresciptionSummeryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportController.processPresciptionSummeryReport
    // business logic not yet extracted for processPresciptionSummeryReport — see eir::uir's module docs
    console.warn("processPresciptionSummeryReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
