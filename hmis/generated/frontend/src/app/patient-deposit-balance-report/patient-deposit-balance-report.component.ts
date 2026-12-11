import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PatientDepositBalanceReportControllerApi } from '../api/patient-deposit-balance-report-controller.api';
import { PatientDepositBalanceReportControllerPatientDepositBalanceDtosView } from '../api/models';

@Component({
  selector: 'app-patient-deposit-balance-report',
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
      <!-- TODO(widget): p:datePicker bound to reportDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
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
      <button type="button" class="ui-button-warning mr-2" (click)="generateReport()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-secondary mr-2" (click)="clearReport()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientDepositBalanceReportController.patientDepositBalanceDtos not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=tblResults) bound to patientDepositBalanceReportController.generateReport: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientDepositBalanceReportController.clearReport: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PatientDepositBalanceReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected patientDepositBalanceReportController: { reportDate: string | null; totalBalance: number | null; patientDepositBalanceDtos: PatientDepositBalanceReportControllerPatientDepositBalanceDtosView[] } = { reportDate: null, totalBalance: null, patientDepositBalanceDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly patientDepositBalanceReportControllerApi: PatientDepositBalanceReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientDepositBalanceReportControllerApi.getReportDate().subscribe({
      next: (value) => { this.patientDepositBalanceReportController.reportDate = value; /* TODO(read): scalar_control_not_proven: patientDepositBalanceReportController.reportDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositBalanceReportController.reportDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.patientDepositBalanceReportControllerApi.getTotalBalance().subscribe({
      next: (value) => { this.patientDepositBalanceReportController.totalBalance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositBalanceReportController.totalBalance', error); },
    });
    this.patientDepositBalanceReportControllerApi.getPatientDepositBalanceDtos().subscribe({
      next: (value) => { this.patientDepositBalanceReportController.patientDepositBalanceDtos = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositBalanceReportController.patientDepositBalanceDtos', error); },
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

  protected generateReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:reportDate:widget_type_unproven: patientDepositBalanceReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:reportDate:widget_type_unproven: patientDepositBalanceReportController.clearReport
    // business logic not yet extracted for clearReport — see eir::uir's module docs
    console.warn("clearReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
