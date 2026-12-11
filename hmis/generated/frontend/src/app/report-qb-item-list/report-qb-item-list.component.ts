import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { QuickBookReportControllerApi } from '../api/quick-book-report-controller.api';

@Component({
  selector: 'app-report-qb-item-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAllBilledItemReport()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="report" formControlName="report">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="1">Daily Return</option>
        <option value="2">Pharmacy GRN and Purchase Bills</option>
        <option value="3">Store GRN and Purchase Bills</option>
        <option value="4">Inward Income</option>
        <option value="5">OPD Credit</option>
        <option value="6">Pharmacy Credit</option>
        <option value="7">Cafe R GRN and Purchase Bills</option>
      </select>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to quickBookReportController.items not emitted: table_attributes_unsupported (column:sortBy, columnGroup) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change listener=#&#123;quickBookReportController.listnerReportNameChange&#125; process=&#64;this update=tbl pan) bound to report: ajax_update_target_unresolved:pan -->
    </form>
  `,
})
export class ReportQbItemListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    report: [''],
  });


  protected quickBookReportController: { fromDate: string | null; toDate: string | null; report: string | null } = { fromDate: null, toDate: null, report: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly quickBookReportControllerApi: QuickBookReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.quickBookReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.quickBookReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.fromDate', error); },
    });
    this.quickBookReportControllerApi.getToDate().subscribe({
      next: (value) => { this.quickBookReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.toDate', error); },
    });
    this.quickBookReportControllerApi.getReport().subscribe({
      next: (value) => { this.quickBookReportController.report = value; if (value != null) { this.form.patchValue({ report: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.report', error); },
    });
  }

  protected createAllBilledItemReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: quickBookReportController.createAllBilledItemReport
    // business logic not yet extracted for createAllBilledItemReport — see eir::uir's module docs
    console.warn("createAllBilledItemReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
