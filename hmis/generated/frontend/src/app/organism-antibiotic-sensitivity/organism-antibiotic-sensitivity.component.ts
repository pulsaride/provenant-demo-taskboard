import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { AntibioticControllerApi } from '../api/antibiotic-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { OrganismAntibioticSensitivityReportApi } from '../api/organism-antibiotic-sensitivity-report.api';
import { OrganismAntibioticSensitivityReportPatientView, OrganismAntibioticSensitivityReportReportDataView } from '../api/models';

@Component({
  selector: 'app-organism-antibiotic-sensitivity',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="process()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <label for="institution">Institution</label>
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, title -->
      <label for="site">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">Select the Site</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, title -->
      <label for="department">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select the Department</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, title -->
      <label for="phn">Patient MRN</label>
      <input id="phn" type="text" formControlName="phn" class="form-control w-100" />
      <!-- TODO(widget-attributes): attributes bound to phn not reproduced: autocomplete, title -->
      <label for="investigation">Investigation</label>
      <select id="investigation" formControlName="investigation">
        <option [ngValue]="null">Select Investigation</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigation not reproduced: title -->
      <label for="referringDoctor">Doctor Name</label>
      <select id="referringDoctor" formControlName="referringDoctor">
        <option [ngValue]="null">Select referring doctor</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to referringDoctor not reproduced: title -->
      <label for="visitType">Visiting Type</label>
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="All">All</option>
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: title -->
      <label for="antibiotic">Antibiotics</label>
      <select id="antibiotic" formControlName="antibiotic">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of selectedItemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to antibiotic not reproduced: filter, filterMatchMode -->
      <label for="sensitivity">Sensitivity</label>
      <select id="sensitivity" formControlName="sensitivity">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="SENSITIVE">SENSITIVE</option>
        <option value="Resistant">RESISTANT</option>
        <option value="Intermediate">INTERMEDIATE</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sensitivity not reproduced: filter, title -->
      <button type="submit" class="ui-button-warning my-4 mx-2" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): output bound to organismAntibioticSensitivityReport.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to organismAntibioticSensitivityReport.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to organismAntibioticSensitivityReport.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ organismAntibioticSensitivityReport.patient?.phn }}</span>
      <!-- TODO(widget): output bound to organismAntibioticSensitivityReport.antibiotic.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.sensitivity }}</span>
      <!-- TODO(widget): p:dataTable bound to organismAntibioticSensitivityReport.reportData not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmdDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmdDepartment) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OrganismAntibioticSensitivityComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly selectedItemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; sensitivity: string } = { fromDate: '', toDate: '', sensitivity: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    phn: [''],
    investigation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referringDoctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
    antibiotic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sensitivity: [''],
  });


  protected antibioticController: { selectedItems: Record<string, string>[] } = { selectedItems: [] };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected organismAntibioticSensitivityReport: { fromDate: string | null; toDate: string | null; patient: OrganismAntibioticSensitivityReportPatientView | null; visitType: string | null; sensitivity: string | null; currentDate: string | null; reportData: OrganismAntibioticSensitivityReportReportDataView[] } = { fromDate: null, toDate: null, patient: null, visitType: null, sensitivity: null, currentDate: null, reportData: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly antibioticControllerApi: AntibioticControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly organismAntibioticSensitivityReportApi: OrganismAntibioticSensitivityReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.organismAntibioticSensitivityReportApi.getFromDate().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.fromDate = value; /* TODO(read): scalar_control_not_proven: organismAntibioticSensitivityReport.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.fromDate', error); },
    });
    this.organismAntibioticSensitivityReportApi.getToDate().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.toDate = value; /* TODO(read): scalar_control_not_proven: organismAntibioticSensitivityReport.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.organismAntibioticSensitivityReportApi.getPatient().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.patient = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.patient', error); },
    });
    this.organismAntibioticSensitivityReportApi.getVisitType().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.visitType', error); },
    });
    this.antibioticControllerApi.getSelectedItems().subscribe({
      next: (value) => { this.antibioticController.selectedItems = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('antibioticController.selectedItems', error); },
    });
    this.organismAntibioticSensitivityReportApi.getSensitivity().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.sensitivity = value; if (value != null) { this.form.patchValue({ sensitivity: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.sensitivity', error); },
    });
    this.organismAntibioticSensitivityReportApi.getCurrentDate().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.currentDate = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.currentDate', error); },
    });
    this.organismAntibioticSensitivityReportApi.getReportData().subscribe({
      next: (value) => { this.organismAntibioticSensitivityReport.reportData = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('organismAntibioticSensitivityReport.reportData', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.antibioticControllerApi.getSelectedItems().subscribe({
      next: (value) => { this.selectedItemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('antibioticController.selectedItems items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('antibiotic', this.selectedItemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: organismAntibioticSensitivityReport.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
