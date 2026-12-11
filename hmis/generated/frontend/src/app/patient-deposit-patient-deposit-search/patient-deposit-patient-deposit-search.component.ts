import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PatientDepositSearchControllerApi } from '../api/patient-deposit-search-controller.api';
import { PatientDepositSearchControllerPatientDepositBillDtosView } from '../api/models';

@Component({
  selector: 'app-patient-deposit-patient-deposit-search',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" placeholder="Search by patient name" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" placeholder="Search by bill number" />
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
      <button type="button" class="ui-button-success mx-1" (click)="searchPatientDeposits()" [disabled]="submitting()">Search</button>
      <button type="button" class="ui-button-secondary mx-1" (click)="clearSearch()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientDepositSearchController.patientDepositBillDtos not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=tblResults) bound to patientDepositSearchController.searchPatientDeposits: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to patientDepositSearchController.clearSearch: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PatientDepositPatientDepositSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    patientName: [''],
    billNo: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected patientDepositSearchController: { fromDate: string | null; toDate: string | null; patientName: string | null; billNo: string | null; totalNetValue: number | null; patientDepositBillDtos: PatientDepositSearchControllerPatientDepositBillDtosView[] } = { fromDate: null, toDate: null, patientName: null, billNo: null, totalNetValue: null, patientDepositBillDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly patientDepositSearchControllerApi: PatientDepositSearchControllerApi,
  ) {}
  // TODO(nav): outcome "/patient_deposit/view/patient_deposit_cancel_reprint?faces-redirect=true" -> /patient-deposit-cancel-reprint; action method navigateToCancelReprintBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/patient_deposit_search.xhtml)
  // TODO(nav): outcome "/patient_deposit/view/patient_deposit_bill_reprint?faces-redirect=true" -> /patient-deposit-bill-reprint; action method navigateToReprintBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/patient_deposit_search.xhtml)
  // TODO(nav): outcome "/patient_deposit/view/patient_deposit_cancel_reprint?faces-redirect=true" -> /patient-deposit-cancel-reprint; action method navigateToViewCancelledBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/patient_deposit_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientDepositSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientDepositSearchController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientDepositSearchController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.fromDate', error); },
    });
    this.patientDepositSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.patientDepositSearchController.toDate = value; /* TODO(read): scalar_control_not_proven: patientDepositSearchController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.toDate', error); },
    });
    this.patientDepositSearchControllerApi.getPatientName().subscribe({
      next: (value) => { this.patientDepositSearchController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.patientName', error); },
    });
    this.patientDepositSearchControllerApi.getBillNo().subscribe({
      next: (value) => { this.patientDepositSearchController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.billNo', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.patientDepositSearchControllerApi.getTotalNetValue().subscribe({
      next: (value) => { this.patientDepositSearchController.totalNetValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.totalNetValue', error); },
    });
    this.patientDepositSearchControllerApi.getPatientDepositBillDtos().subscribe({
      next: (value) => { this.patientDepositSearchController.patientDepositBillDtos = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientDepositSearchController.patientDepositBillDtos', error); },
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

  protected searchPatientDeposits(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientDepositSearchController.searchPatientDeposits
    // business logic not yet extracted for searchPatientDeposits — see eir::uir's module docs
    console.warn("searchPatientDeposits: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientDepositSearchController.clearSearch
    // business logic not yet extracted for clearSearch — see eir::uir's module docs
    console.warn("clearSearch: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
