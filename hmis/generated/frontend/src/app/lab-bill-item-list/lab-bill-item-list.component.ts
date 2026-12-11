import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationStatus, SearchDateType } from '../api/models';

@Component({
  selector: 'app-lab-bill-item-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillItemsForLabs()" data-legacy-body>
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
      <select id="searchDateType" formControlName="searchDateType">
        @for (item of searchDateTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to searchDateType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="equipment" formControlName="equipment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to equipment not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="orderedInstitution" formControlName="orderedInstitution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to orderedInstitution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="orderedSite" formControlName="orderedSite">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to orderedSite not reproduced: filter -->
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.billItems not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to orderedInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to orderedSite: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LabBillItemListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly searchDateTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchDateType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    equipment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedSite: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { searchDateTypes: Record<string, string>[]; patientInvestigationStatuses: Record<string, string>[] } = { searchDateTypes: [], patientInvestigationStatuses: [] };

  protected patientInvestigationController: { searchDateType: SearchDateType | null; fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; hospitalFeeTotal: number | null; staffFeeTotal: number | null; grossFeeTotal: number | null; discountTotal: number | null; netTotal: number | null } = { searchDateType: null, fromDate: null, toDate: null, patientInvestigationStatus: null, hospitalFeeTotal: null, staffFeeTotal: null, grossFeeTotal: null, discountTotal: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getSearchDateType().subscribe({
      next: (value) => { this.patientInvestigationController.searchDateType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.searchDateType', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.enumController.searchDateTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes', error); },
    });
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.patientInvestigationController.patientInvestigationStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.patientInvestigationControllerApi.getHospitalFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.hospitalFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.hospitalFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getStaffFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.staffFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.staffFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getGrossFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.grossFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.grossFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.patientInvestigationController.discountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.discountTotal', error); },
    });
    this.patientInvestigationControllerApi.getNetTotal().subscribe({
      next: (value) => { this.patientInvestigationController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.netTotal', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.searchDateTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes items', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('searchDateType', this.searchDateTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected listBillItemsForLabs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.listBillItemsForLabs
    // business logic not yet extracted for listBillItemsForLabs — see eir::uir's module docs
    console.warn("listBillItemsForLabs: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
