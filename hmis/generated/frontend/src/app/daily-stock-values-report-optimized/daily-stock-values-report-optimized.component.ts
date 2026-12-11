import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyDailyStockReportOptimizedControllerApi } from '../api/pharmacy-daily-stock-report-optimized-controller.api';

@Component({
  selector: 'app-daily-stock-values-report-optimized',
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
      <label for="fromDate" class="form-label fw-bold">Date</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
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
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <button type="button" class="ui-priority-primary" (click)="processDailyStockBalanceReportOptimized()" [disabled]="submitting()">Generate Report </button>
      <button type="button" (click)="downloadExcel()" [disabled]="submitting()">Download Excel</button>
      <button type="button" (click)="navigateToPrintPage()" [disabled]="submitting()">Print</button>
      <button type="button" class="ui-button-secondary" (click)="clearFilters()" [disabled]="submitting()">Clear</button>
      <span>{{ displayValues.fromDate }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValueAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValueAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pharmacyDailyStockReportOptimizedController.drillDownAllForSection not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pharmacyDailyStockReportOptimizedController.drillDownAllForSection not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pharmacyDailyStockReportOptimizedController.drillDownAllForSection not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pharmacyDailyStockReportOptimizedController.drillDownAllForSection not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValueAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValueAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValue not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbSite cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=reportSection exportButtons) bound to pharmacyDailyStockReportOptimizedController.processDailyStockBalanceReportOptimized: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pharmacyDailyStockReportOptimizedController.clearFilters: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class DailyStockValuesReportOptimizedComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string } = { fromDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyDailyStockReportOptimizedController: { fromDate: string | null } = { fromDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyDailyStockReportOptimizedControllerApi: PharmacyDailyStockReportOptimizedControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method drillDownAllForSection(literal): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_report_optimized.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method drillDownSingleAtomic(literal, path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_report_optimized.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyDailyStockReportOptimizedControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyDailyStockReportOptimizedController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyDailyStockReportOptimizedController.fromDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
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

  protected processDailyStockBalanceReportOptimized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyDailyStockReportOptimizedController.processDailyStockBalanceReportOptimized
    // business logic not yet extracted for processDailyStockBalanceReportOptimized — see eir::uir's module docs
    console.warn("processDailyStockBalanceReportOptimized: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyDailyStockReportOptimizedController.downloadExcel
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
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyDailyStockReportOptimizedController.navigateToPrintPage
    // business logic not yet extracted for navigateToPrintPage — see eir::uir's module docs
    console.warn("navigateToPrintPage: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_report_optimized.xhtml)
    // TODO(nav): outcome "/pharmacy/reports/summary_reports/daily_stock_values_report_print?faces-redirect=true" -> /daily-stock-values-report-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_report_optimized.xhtml)
    this.submitting.set(false);
  }

  protected clearFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyDailyStockReportOptimizedController.clearFilters
    // business logic not yet extracted for clearFilters — see eir::uir's module docs
    console.warn("clearFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
