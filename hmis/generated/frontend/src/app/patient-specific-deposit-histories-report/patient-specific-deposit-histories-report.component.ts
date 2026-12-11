import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientSpecificDepositHistoryReportControllerApi } from '../api/patient-specific-deposit-history-report-controller.api';
import { PatientControllerPatientView } from '../api/models';

@Component({
  selector: 'app-patient-specific-deposit-histories-report',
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
      <input id="searchPatientPhoneNumber" type="text" formControlName="searchPatientPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to searchPatientPhoneNumber not reproduced: autocomplete, onfocus -->
      <button type="button" (click)="searchByPatientPhoneNumber()" [disabled]="submitting()">searchByPatientPhoneNumber</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to patientController.searchedPatients not emitted: endpoint_not_available -->
      <label class="mx-3">Name</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.nameWithTitle }}</span>
      <label class="mx-3">MRN</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.phn }}</span>
      <label class="mx-3">Gender</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.sex }}</span>
      <label class="mx-3">Age</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.ageAsString }}</span>
      <label class="mx-3">Mobile No.</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.mobile }}</span>
      <label class="mx-3">Phone No.</label>
      <label class="mx-3">:</label>
      <span>{{ patientController.patient?.person?.phone }}</span>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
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
      <button type="button" class="ui-button-warning mr-2" (click)="processPatientDepositHistoriesReport()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-secondary mr-2" (click)="clearPatientDepositHistoriesReport()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientSpecificDepositHistoryReportController.patientDepositHistoryDtos not emitted: table_attributes_unsupported (column:headerText, column:sortBy, sortMode) -->
      <!-- TODO(p:commandButton event=action process=&#64;this txtQuickSearchPhoneNumber update=ptSearch) bound to patientController.searchByPatientPhoneNumber: ajax_process_search_expression:&#64;this txtQuickSearchPhoneNumber -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:frmPatientSpecificReport:ptSearch) bound to offset:4914: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=tblResults) bound to patientSpecificDepositHistoryReportController.processPatientDepositHistoriesReport: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientSpecificDepositHistoryReportController.clearPatientDepositHistoriesReport: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PatientSpecificDepositHistoriesReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchPatientPhoneNumber: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected patientController: { searchPatientPhoneNumber: string | null; patient: PatientControllerPatientView | null } = { searchPatientPhoneNumber: null, patient: null };

  protected patientSpecificDepositHistoryReportController: { fromDate: string | null; toDate: string | null; totalCredit: number | null; totalDebit: number | null } = { fromDate: null, toDate: null, totalCredit: null, totalDebit: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientSpecificDepositHistoryReportControllerApi: PatientSpecificDepositHistoryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getSearchPatientPhoneNumber().subscribe({
      next: (value) => { this.patientController.searchPatientPhoneNumber = value; if (value != null) { this.form.patchValue({ searchPatientPhoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPatientPhoneNumber', error); },
    });
    this.patientControllerApi.getPatient().subscribe({
      next: (value) => { this.patientController.patient = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.patient', error); },
    });
    this.patientSpecificDepositHistoryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientSpecificDepositHistoryReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientSpecificDepositHistoryReportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientSpecificDepositHistoryReportController.fromDate', error); },
    });
    this.patientSpecificDepositHistoryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.patientSpecificDepositHistoryReportController.toDate = value; /* TODO(read): scalar_control_not_proven: patientSpecificDepositHistoryReportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientSpecificDepositHistoryReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.patientSpecificDepositHistoryReportControllerApi.getTotalCredit().subscribe({
      next: (value) => { this.patientSpecificDepositHistoryReportController.totalCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientSpecificDepositHistoryReportController.totalCredit', error); },
    });
    this.patientSpecificDepositHistoryReportControllerApi.getTotalDebit().subscribe({
      next: (value) => { this.patientSpecificDepositHistoryReportController.totalDebit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientSpecificDepositHistoryReportController.totalDebit', error); },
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

  protected searchByPatientPhoneNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this txtQuickSearchPhoneNumber: patientController.searchByPatientPhoneNumber
    // business logic not yet extracted for searchByPatientPhoneNumber — see eir::uir's module docs
    console.warn("searchByPatientPhoneNumber: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processPatientDepositHistoriesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientSpecificDepositHistoryReportController.processPatientDepositHistoriesReport
    // business logic not yet extracted for processPatientDepositHistoriesReport — see eir::uir's module docs
    console.warn("processPatientDepositHistoriesReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearPatientDepositHistoriesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientSpecificDepositHistoryReportController.clearPatientDepositHistoriesReport
    // business logic not yet extracted for clearPatientDepositHistoriesReport — see eir::uir's module docs
    console.warn("clearPatientDepositHistoriesReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
