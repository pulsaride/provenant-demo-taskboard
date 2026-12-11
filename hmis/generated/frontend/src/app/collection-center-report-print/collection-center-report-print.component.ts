import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-collection-center-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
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
      <select id="route" formControlName="route">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="category" formControlName="category">
        <option [ngValue]="null">Please select a laboratory category</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to investigation not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phn" type="text" formControlName="phn" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" />
      <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="listCcReportPrint()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="exportCollectionCenterReportPrintToPDF()" [disabled]="submitting()">PDF </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.patientInvestigations not emitted: table_attributes_unsupported (column:exportValue) -->
      <button type="button" routerLink="/collection-center-report-print-view">collection-center-report-print-view</button>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CollectionCenterReportPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<InvestigationCategory>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; name: string } = { fromDate: '', toDate: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    phn: [''],
    invoiceNumber: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected reportController: { fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; phn: string | null; invoiceNumber: string | null } = { fromDate: null, toDate: null, patientInvestigationStatus: null, phn: null, invoiceNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.reportControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.reportController.patientInvestigationStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.reportControllerApi.getPhn().subscribe({
      next: (value) => { this.reportController.phn = value; if (value != null) { this.form.patchValue({ phn: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.phn', error); },
    });
    this.reportControllerApi.getInvoiceNumber().subscribe({
      next: (value) => { this.reportController.invoiceNumber = value; if (value != null) { this.form.patchValue({ invoiceNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.invoiceNumber', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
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

  protected listCcReportPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.listCcReportPrint
    // business logic not yet extracted for listCcReportPrint — see eir::uir's module docs
    console.warn("listCcReportPrint: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterReportPrintToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportCollectionCenterReportPrintToPDF
    // business logic not yet extracted for exportCollectionCenterReportPrintToPDF — see eir::uir's module docs
    console.warn("exportCollectionCenterReportPrintToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
