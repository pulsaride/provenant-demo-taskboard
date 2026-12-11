import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientDepositHistoryControllerApi } from '../api/patient-deposit-history-controller.api';
import { PatientControllerSearchPatientForPatientDepostRequest, PatientDepositHistoryControllerPatientDepositHistoryDtosView, PatientDepositHistoryControllerPatientView } from '../api/models';

@Component({
  selector: 'app-patient-deposit-history',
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
      <input id="searchName" type="text" formControlName="searchName" class="w-100" placeholder="Search by name" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchPhone" type="text" formControlName="searchPhone" class="w-100" placeholder="Search by phone" />
      <!-- TODO(widget-attributes): attributes bound to searchPhone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchMrn" type="text" formControlName="searchMrn" class="w-100" placeholder="Search by MRN" />
      <!-- TODO(widget-attributes): attributes bound to searchMrn not reproduced: autocomplete -->
      <button type="button" (click)="searchPatientForPatientDepost()" [disabled]="submitting()">Search Patient</button>
      <!-- TODO(widget): p:dataTable bound to patientController.searchedPatients not emitted: endpoint_not_available -->
      <button type="button" (click)="clearPatientSelection()" [disabled]="submitting()">Change Patient</button>
      <label class="mb-1 d-block">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
      <label class="mb-1 d-block">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
      <label class="mb-1 d-block">Institution (Optional)</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <label class="mb-1 d-block">Site (Optional)</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <label class="mb-1 d-block">Department (Optional)</label>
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
      <button type="button" (click)="searchPatientDepositHistory()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="clearSearch()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientDepositHistoryController.patientDepositHistoryDtos not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientController.searchPatientForPatientDepost: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to offset:6874: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientDepositHistoryController.clearPatientSelection: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=tblResults) bound to patientDepositHistoryController.searchPatientDepositHistory: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientDepositHistoryController.clearSearch: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PatientDepositHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchName: [''],
    searchPhone: [''],
    searchMrn: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected patientController: { searchName: string | null; searchPhone: string | null; searchMrn: string | null } = { searchName: null, searchPhone: null, searchMrn: null };

  protected patientDepositHistoryController: { fromDate: string | null; toDate: string | null; patient: PatientDepositHistoryControllerPatientView | null; totalCredit: number | null; totalDebit: number | null; patientDepositHistoryDtos: PatientDepositHistoryControllerPatientDepositHistoryDtosView[] } = { fromDate: null, toDate: null, patient: null, totalCredit: null, totalDebit: null, patientDepositHistoryDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientDepositHistoryControllerApi: PatientDepositHistoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getSearchName().subscribe({
      next: (value) => { this.patientController.searchName = value; if (value != null) { this.form.patchValue({ searchName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchName', error); },
    });
    this.patientControllerApi.getSearchPhone().subscribe({
      next: (value) => { this.patientController.searchPhone = value; if (value != null) { this.form.patchValue({ searchPhone: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchPhone', error); },
    });
    this.patientControllerApi.getSearchMrn().subscribe({
      next: (value) => { this.patientController.searchMrn = value; if (value != null) { this.form.patchValue({ searchMrn: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.searchMrn', error); },
    });
    this.patientDepositHistoryControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientDepositHistoryController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientDepositHistoryController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.fromDate', error); },
    });
    this.patientDepositHistoryControllerApi.getToDate().subscribe({
      next: (value) => { this.patientDepositHistoryController.toDate = value; /* TODO(read): scalar_control_not_proven: patientDepositHistoryController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.patientDepositHistoryControllerApi.getPatient().subscribe({
      next: (value) => { this.patientDepositHistoryController.patient = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.patient', error); },
    });
    this.patientDepositHistoryControllerApi.getTotalCredit().subscribe({
      next: (value) => { this.patientDepositHistoryController.totalCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.totalCredit', error); },
    });
    this.patientDepositHistoryControllerApi.getTotalDebit().subscribe({
      next: (value) => { this.patientDepositHistoryController.totalDebit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.totalDebit', error); },
    });
    this.patientDepositHistoryControllerApi.getPatientDepositHistoryDtos().subscribe({
      next: (value) => { this.patientDepositHistoryController.patientDepositHistoryDtos = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositHistoryController.patientDepositHistoryDtos', error); },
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

  protected searchPatientForPatientDepost(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/patient_deposit/patient_deposit_history.xhtml)
    const body = { searchMrn: this.form.getRawValue().searchMrn, searchName: this.form.getRawValue().searchName, searchPhone: this.form.getRawValue().searchPhone } as unknown as PatientControllerSearchPatientForPatientDepostRequest;
    this.patientControllerApi.searchPatientForPatientDepost(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientForPatientDepost', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearPatientSelection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientDepositHistoryController.clearPatientSelection
    // business logic not yet extracted for clearPatientSelection — see eir::uir's module docs
    console.warn("clearPatientSelection: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientDepositHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientDepositHistoryController.searchPatientDepositHistory
    // business logic not yet extracted for searchPatientDepositHistory — see eir::uir's module docs
    console.warn("searchPatientDepositHistory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientDepositHistoryController.clearSearch
    // business logic not yet extracted for clearSearch — see eir::uir's module docs
    console.warn("clearSearch: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
