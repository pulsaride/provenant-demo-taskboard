import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-report-out-side-inward-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createOutSideBills()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string">
        <option value="0">Discharge Date</option>
        <option value="1">Added Date</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to string not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string1" formControlName="string1">
        <option value="0">Not Paid</option>
        <option value="1">Paid</option>
        <option value="2">All</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to string1 not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportOutSideInwardBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    string: [''],
    string1: [''],
  });


  protected inwardReportController: { fromDate: string | null; toDate: string | null; total: number | null } = { fromDate: null, toDate: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/report_out_side_inward_bill.xhtml@4904)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.inwardReportController.total = value;  },
      error: (error: unknown) => { console.error('inwardReportController.total', error); },
    });
  }

  protected createOutSideBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardReportController.createOutSideBills
    // business logic not yet extracted for createOutSideBills — see eir::uir's module docs
    console.warn("createOutSideBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
