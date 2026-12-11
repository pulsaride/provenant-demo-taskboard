import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { InwardReportControllerListBhtViceIncomeRequest } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-vice-income-by-caregories',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBhtViceIncome()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.individualBhtIncomeByCategoryRecord not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class InwardReportBhtViceIncomeByCaregoriesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected inwardReportController: { fromDate: string | null; toDate: string | null; grossTotals: number | null; discounts: number | null; netTotals: number | null } = { fromDate: null, toDate: null, grossTotals: null, discounts: null, netTotals: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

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
    this.inwardReportControllerApi.getGrossTotals().subscribe({
      next: (value) => { this.inwardReportController.grossTotals = value;  },
      error: (error: unknown) => { console.error('inwardReportController.grossTotals', error); },
    });
    this.inwardReportControllerApi.getDiscounts().subscribe({
      next: (value) => { this.inwardReportController.discounts = value;  },
      error: (error: unknown) => { console.error('inwardReportController.discounts', error); },
    });
    this.inwardReportControllerApi.getNetTotals().subscribe({
      next: (value) => { this.inwardReportController.netTotals = value;  },
      error: (error: unknown) => { console.error('inwardReportController.netTotals', error); },
    });
  }

  protected listBhtViceIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as InwardReportControllerListBhtViceIncomeRequest;
    this.inwardReportControllerApi.listBhtViceIncome(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listBhtViceIncome', error);
        this.submitting.set(false);
      },
    });
  }
}
