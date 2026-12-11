import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-opd-weekly',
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
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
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
      <!-- TODO(widget): p:selectOneMenu bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="month" formControlName="month">
        <option [ngValue]="null">Please Select a Month</option>
        @for (item of monthsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to month not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="detail">Detail</option>
        <option value="summary">Summary</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <button type="button" (click)="generateOPDWeeklyReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportDetailedWeeklyOPDReportToExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="exportWeeklyOPDSummaryReportToExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="exportDetailedWeeklyOPDReportToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportWeeklyOPDSummaryReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): ui:repeat bound to reportsController.groupedBillItemsWeekly.entrySet not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdWeeklyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Month>); not extracted yet
  protected readonly monthsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    month: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
    reportType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected reportsController: { visitType: string | null; reportType: string | null } = { visitType: null, reportType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.reportsControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportsController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.visitType', error); },
    });
    this.reportsControllerApi.getReportType().subscribe({
      next: (value) => { this.reportsController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.reportType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('department', this.departmentsOfInstitutionAndSiteOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected generateOPDWeeklyReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w3_supertype_unresolved:Serializable(w5_package_not_captured:com.itextpdf.text)): reportsController.generateOPDWeeklyReport
    // business logic not yet extracted for generateOPDWeeklyReport — see eir::uir's module docs
    console.warn("generateOPDWeeklyReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDetailedWeeklyOPDReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w3_supertype_unresolved:Serializable(w5_package_not_captured:com.itextpdf.text)): reportsController.exportDetailedWeeklyOPDReportToExcel
    // business logic not yet extracted for exportDetailedWeeklyOPDReportToExcel — see eir::uir's module docs
    console.warn("exportDetailedWeeklyOPDReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportWeeklyOPDSummaryReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w3_supertype_unresolved:Serializable(w5_package_not_captured:com.itextpdf.text)): reportsController.exportWeeklyOPDSummaryReportToExcel
    // business logic not yet extracted for exportWeeklyOPDSummaryReportToExcel — see eir::uir's module docs
    console.warn("exportWeeklyOPDSummaryReportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDetailedWeeklyOPDReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w3_supertype_unresolved:Serializable(w5_package_not_captured:com.itextpdf.text)): reportsController.exportDetailedWeeklyOPDReportToPDF
    // business logic not yet extracted for exportDetailedWeeklyOPDReportToPDF — see eir::uir's module docs
    console.warn("exportDetailedWeeklyOPDReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportWeeklyOPDSummaryReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured (import on demand: w3_supertype_unresolved:Serializable(w5_package_not_captured:com.itextpdf.text)): reportsController.exportWeeklyOPDSummaryReportToPDF
    // business logic not yet extracted for exportWeeklyOPDSummaryReportToPDF — see eir::uir's module docs
    console.warn("exportWeeklyOPDSummaryReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
