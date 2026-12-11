import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';
import { ReportViewType } from '../api/models';

@Component({
  selector: 'app-pharmacy-income-and-cost-report',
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
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportViewType" formControlName="reportViewType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of pharmacyIncomeCostReportViewTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportViewType not reproduced: class, filterMatchMode -->
      <button type="button" class="ui-button-success m-1" (click)="processPharmacyIncomeAndCostReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="calPharmacyIncomeAndCostReportByBill()" [disabled]="submitting()">Calculate Bill Totals</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyIncomeAndCostReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly pharmacyIncomeCostReportViewTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportViewType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { pharmacyIncomeCostReportViewTypes: Record<string, string>[] } = { pharmacyIncomeCostReportViewTypes: [] };

  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacySummaryReportController: { fromDate: string | null; toDate: string | null; reportViewType: ReportViewType | null } = { fromDate: null, toDate: null, reportViewType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySummaryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.fromDate', error); },
    });
    this.pharmacySummaryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.pharmacySummaryReportControllerApi.getReportViewType().subscribe({
      next: (value) => { this.pharmacySummaryReportController.reportViewType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.reportViewType', error); },
    });
    this.enumControllerApi.getPharmacyIncomeCostReportViewTypes().subscribe({
      next: (value) => { this.enumController.pharmacyIncomeCostReportViewTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyIncomeCostReportViewTypes', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPharmacyIncomeCostReportViewTypes().subscribe({
      next: (value) => { this.pharmacyIncomeCostReportViewTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyIncomeCostReportViewTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportViewType', this.pharmacyIncomeCostReportViewTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processPharmacyIncomeAndCostReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySummaryReportController.processPharmacyIncomeAndCostReport
    // business logic not yet extracted for processPharmacyIncomeAndCostReport — see eir::uir's module docs
    console.warn("processPharmacyIncomeAndCostReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calPharmacyIncomeAndCostReportByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySummaryReportController.calPharmacyIncomeAndCostReportByBill
    // business logic not yet extracted for calPharmacyIncomeAndCostReportByBill — see eir::uir's module docs
    console.warn("calPharmacyIncomeAndCostReportByBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
