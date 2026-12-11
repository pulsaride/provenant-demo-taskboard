import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RevenueControllerApi } from '../api/revenue-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { RevenueControllerFillRevenueSummeryRequest, RevenueControllerRowsView, SearchControllerCreateDueFeeTableAllRequest } from '../api/models';

@Component({
  selector: 'app-revenue-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="button" (click)="fillRevenueSummery()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createDueFeeTableAll()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to revenueController.rows not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class RevenueSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected revenueController: { toDate: string | null; rows: RevenueControllerRowsView[] } = { toDate: null, rows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly revenueControllerApi: RevenueControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/revenue_reports/revenue_summery.xhtml@1601)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.revenueControllerApi.getToDate().subscribe({
      next: (value) => { this.revenueController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('revenueController.toDate', error); },
    });
    this.revenueControllerApi.getRows().subscribe({
      next: (value) => { this.revenueController.rows = value;  },
      error: (error: unknown) => { console.error('revenueController.rows', error); },
    });
  }

  protected fillRevenueSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as RevenueControllerFillRevenueSummeryRequest;
    this.revenueControllerApi.fillRevenueSummery(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillRevenueSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected createDueFeeTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateDueFeeTableAllRequest;
    this.searchControllerApi.createDueFeeTableAll(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createDueFeeTableAll', error);
        this.submitting.set(false);
      },
    });
  }
}
