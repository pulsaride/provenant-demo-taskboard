import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AnalysisControllerApi } from '../api/analysis-controller.api';
import { BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-daily-bill-type-counts',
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
      <label for="fromDate" class="mx-3">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <label for="department" class="mx-3">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter -->
      <button type="button" (click)="processDailyBillTypeCount()" [disabled]="submitting()">List</button>
      <button type="button" (click)="exportExcel()" [disabled]="submitting()">Export Excel</button>
      @for (billType of analysisController.getUniqueBillTypes; track $index) {
        <th><!-- TODO(ui_text): text_expression_not_carried --></th>
      }
      <!-- TODO(widget): ui:repeat bound to analysisController.dailyBillReportBundle.billSummaries not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DailyBillTypeCountsComponent implements OnInit {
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
  });


  protected analysisController: { fromDate: string | null; toDate: string | null; getUniqueBillTypes: BillTypeAtomic[] } = { fromDate: null, toDate: null, getUniqueBillTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly analysisControllerApi: AnalysisControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.analysisControllerApi.getFromDate().subscribe({
      next: (value) => { this.analysisController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('analysisController.fromDate', error); },
    });
    this.analysisControllerApi.getToDate().subscribe({
      next: (value) => { this.analysisController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('analysisController.toDate', error); },
    });
    this.analysisControllerApi.getGetUniqueBillTypes().subscribe({
      next: (value) => { this.analysisController.getUniqueBillTypes = value;  },
      error: (error: unknown) => { console.error('analysisController.getUniqueBillTypes', error); },
    });
  }

  protected processDailyBillTypeCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: analysisController.processDailyBillTypeCount
    // business logic not yet extracted for processDailyBillTypeCount — see eir::uir's module docs
    console.warn("processDailyBillTypeCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: analysisController.exportExcel
    // business logic not yet extracted for exportExcel — see eir::uir's module docs
    console.warn("exportExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
