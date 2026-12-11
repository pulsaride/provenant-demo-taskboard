import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-laboratory-workload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="detail">Detail</option>
        <option value="summary">Summary</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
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
      <!-- TODO(widget): p:autoComplete bound to category not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mrnNo" type="text" formControlName="mrnNo" class="w-100" />
      <!-- TODO(widget): p:autoComplete bound to investigation not emitted: entity_converter_not_proven:source_shape (multiple, onfocus, scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to referingDoctor not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="laboratoryWorkloadReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportLaboratoryWorkloadReportToPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportLaboratoryWorkloadDetailReportToPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
      <button type="button" routerLink="/laboratory-workload-view">laboratory-workload-view</button>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LaboratoryWorkloadComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    reportType: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
    mrnNo: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected reportsController: { fromDate: string | null; toDate: string | null; reportType: string | null; visitType: string | null; mrnNo: string | null } = { fromDate: null, toDate: null, reportType: null, visitType: null, mrnNo: null };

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
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportsController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value; /* TODO(read): scalar_control_not_proven: reportsController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
    this.reportsControllerApi.getReportType().subscribe({
      next: (value) => { this.reportsController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.reportType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.reportsControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportsController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.visitType', error); },
    });
    this.reportsControllerApi.getMrnNo().subscribe({
      next: (value) => { this.reportsController.mrnNo = value; if (value != null) { this.form.patchValue({ mrnNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.mrnNo', error); },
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

  protected laboratoryWorkloadReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.laboratoryWorkloadReport
    // business logic not yet extracted for laboratoryWorkloadReport — see eir::uir's module docs
    console.warn("laboratoryWorkloadReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportLaboratoryWorkloadReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportLaboratoryWorkloadReportToPDF
    // business logic not yet extracted for exportLaboratoryWorkloadReportToPDF — see eir::uir's module docs
    console.warn("exportLaboratoryWorkloadReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportLaboratoryWorkloadDetailReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportLaboratoryWorkloadDetailReportToPDF
    // business logic not yet extracted for exportLaboratoryWorkloadDetailReportToPDF — see eir::uir's module docs
    console.warn("exportLaboratoryWorkloadDetailReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
