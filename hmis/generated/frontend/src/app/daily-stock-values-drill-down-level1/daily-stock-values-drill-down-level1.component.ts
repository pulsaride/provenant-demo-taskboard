import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyDailyStockDrillDownLevel1ControllerApi } from '../api/pharmacy-daily-stock-drill-down-level1-controller.api';
import { BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-daily-stock-values-drill-down-level1',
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
      <button type="button" class="ui-button-secondary" (click)="navigateBackToF15()" [disabled]="submitting()">Back to F15</button>
      <label for="fromDate" class="form-label fw-bold">From Date</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
      <label for="toDate" class="form-label fw-bold">To Date</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern, showOn -->
      <label for="institution" class="form-label fw-bold">Institution</label>
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="transactionType" formControlName="transactionType" (change)="ajax_transactionType_valueChange()">
        <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedAtomics" formControlName="selectedAtomics" multiple>
        @for (item of availableAtomicsOptions(); track $index) {
          <option [ngValue]="item">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedAtomics not reproduced: columns, layout -->
      <button type="button" class="ui-button-success" (click)="processReport()" [disabled]="submitting()">Generate Report</button>
      <button type="button" (click)="downloadExcel()" [disabled]="submitting()">Download Excel</button>
      <button type="button" (click)="navigateToPrintPage()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbSite cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DailyStockValuesDrillDownLevel1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly availableAtomicsOptions = signal<ReadonlyArray<{ label: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    transactionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedAtomics: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyDailyStockDrillDownLevel1Controller: { fromDate: string | null; toDate: string | null; selectedAtomics: BillTypeAtomic[]; availableAtomics: BillTypeAtomic[] } = { fromDate: null, toDate: null, selectedAtomics: [], availableAtomics: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyDailyStockDrillDownLevel1ControllerApi: PharmacyDailyStockDrillDownLevel1ControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method drillToLevel2(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level1.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.fromDate', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getSelectedAtomics().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getAvailableAtomics().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.availableAtomics = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.availableAtomics', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getAvailableAtomics().subscribe({
      next: (value) => { this.availableAtomicsOptions.set(value as unknown as ReadonlyArray<{ label: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.availableAtomics items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('department', this.departmentsOfInstitutionAndSiteOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateBackToF15(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDailyStockDrillDownLevel1Controller.navigateBackToF15
    // business logic not yet extracted for navigateBackToF15 — see eir::uir's module docs
    console.warn("navigateBackToF15: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /daily-stock-values-report-optimized; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level1.xhtml)
    this.submitting.set(false);
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDailyStockDrillDownLevel1Controller.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDailyStockDrillDownLevel1Controller.downloadExcel
    // business logic not yet extracted for downloadExcel — see eir::uir's module docs
    console.warn("downloadExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPrintPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDailyStockDrillDownLevel1Controller.navigateToPrintPage
    // business logic not yet extracted for navigateToPrintPage — see eir::uir's module docs
    console.warn("navigateToPrintPage: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level1.xhtml)
    // TODO(nav): outcome "/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level1_print?faces-redirect=true" -> /daily-stock-values-drill-down-level1-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level1.xhtml)
    this.submitting.set(false);
  }

  protected ajax_transactionType_valueChange(): void {
    if (this.form.controls['transactionType'].invalid) {
      this.form.controls['transactionType'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyDailyStockDrillDownLevel1Controller.onTransactionTypeChange
  }
}
