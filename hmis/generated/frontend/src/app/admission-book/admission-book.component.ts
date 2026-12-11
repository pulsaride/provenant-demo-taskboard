import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-admission-book',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAdmissionBookNew()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <label for="dateBasis">Date Basis</label>
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Created Date (default)</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <label for="institution">Institution</label>
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site">Site</label>
      <select id="site" formControlName="site" (change)="ajax_site_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withoutCancelBHT" type="checkbox" formControlName="withoutCancelBHT" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string">
        <option value="0">All</option>
        <option value="1">Not Discharged &amp; Payment Not Finalized</option>
        <option value="2">Discharged &amp; Payment Not Finalized</option>
        <option value="3">Discharged and Payment Finalized</option>
      </select>
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="checkbox" formControlName="bhtNo" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentMethord" type="checkbox" formControlName="paymentMethord" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="checkbox" formControlName="creditCompany" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="person" type="checkbox" formControlName="person" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="guardian" type="checkbox" formControlName="guardian" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="room" type="checkbox" formControlName="room" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refDoctor" type="checkbox" formControlName="refDoctor" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="addmitDetails" type="checkbox" formControlName="addmitDetails" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billedBy" type="checkbox" formControlName="billedBy" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="finalBillTotal" type="checkbox" formControlName="finalBillTotal" />
      <!-- TODO(widget): p:dataTable bound to inwardReportController.patientEncounters not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;this) bound to string: ajax_update_search_expression:&#64;this -->
    </form>
  `,
})
export class AdmissionBookComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dateBasis: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    withoutCancelBHT: [false],
    string: [''],
    bhtNo: [false],
    paymentMethord: [false],
    creditCompany: [false],
    person: [false],
    guardian: [false],
    room: [false],
    refDoctor: [false],
    addmitDetails: [false],
    billedBy: [false],
    finalBillTotal: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; withoutCancelBHT: boolean | null; bhtNo: boolean | null; paymentMethord: boolean | null; creditCompany: boolean | null; person: boolean | null; guardian: boolean | null; room: boolean | null; refDoctor: boolean | null; addmitDetails: boolean | null; billedBy: boolean | null; finalBillTotal: boolean | null; netTotal: number | null; netPaid: number | null } = { fromDate: null, toDate: null, dateBasis: null, withoutCancelBHT: null, bhtNo: null, paymentMethord: null, creditCompany: null, person: null, guardian: null, room: null, refDoctor: null, addmitDetails: null, billedBy: null, finalBillTotal: null, netTotal: null, netPaid: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/admission_book.xhtml@16634)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.dateBasis', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardReportControllerApi.getWithoutCancelBHT().subscribe({
      next: (value) => { this.inwardReportController.withoutCancelBHT = value; /* TODO(read): scalar_control_not_proven: inwardReportController.withoutCancelBHT */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.withoutCancelBHT', error); },
    });
    this.inwardReportControllerApi.getBhtNo().subscribe({
      next: (value) => { this.inwardReportController.bhtNo = value; /* TODO(read): scalar_control_not_proven: inwardReportController.bhtNo */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.bhtNo', error); },
    });
    this.inwardReportControllerApi.getPaymentMethord().subscribe({
      next: (value) => { this.inwardReportController.paymentMethord = value; /* TODO(read): scalar_control_not_proven: inwardReportController.paymentMethord */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethord', error); },
    });
    this.inwardReportControllerApi.getCreditCompany().subscribe({
      next: (value) => { this.inwardReportController.creditCompany = value; /* TODO(read): scalar_control_not_proven: inwardReportController.creditCompany */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.creditCompany', error); },
    });
    this.inwardReportControllerApi.getPerson().subscribe({
      next: (value) => { this.inwardReportController.person = value; /* TODO(read): scalar_control_not_proven: inwardReportController.person */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.person', error); },
    });
    this.inwardReportControllerApi.getGuardian().subscribe({
      next: (value) => { this.inwardReportController.guardian = value; /* TODO(read): scalar_control_not_proven: inwardReportController.guardian */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.guardian', error); },
    });
    this.inwardReportControllerApi.getRoom().subscribe({
      next: (value) => { this.inwardReportController.room = value; /* TODO(read): scalar_control_not_proven: inwardReportController.room */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.room', error); },
    });
    this.inwardReportControllerApi.getRefDoctor().subscribe({
      next: (value) => { this.inwardReportController.refDoctor = value; /* TODO(read): scalar_control_not_proven: inwardReportController.refDoctor */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.refDoctor', error); },
    });
    this.inwardReportControllerApi.getAddmitDetails().subscribe({
      next: (value) => { this.inwardReportController.addmitDetails = value; /* TODO(read): scalar_control_not_proven: inwardReportController.addmitDetails */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.addmitDetails', error); },
    });
    this.inwardReportControllerApi.getBilledBy().subscribe({
      next: (value) => { this.inwardReportController.billedBy = value; /* TODO(read): scalar_control_not_proven: inwardReportController.billedBy */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.billedBy', error); },
    });
    this.inwardReportControllerApi.getFinalBillTotal().subscribe({
      next: (value) => { this.inwardReportController.finalBillTotal = value; /* TODO(read): scalar_control_not_proven: inwardReportController.finalBillTotal */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.finalBillTotal', error); },
    });
    this.inwardReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.inwardReportController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.netTotal', error); },
    });
    this.inwardReportControllerApi.getNetPaid().subscribe({
      next: (value) => { this.inwardReportController.netPaid = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.netPaid', error); },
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

  protected fillAdmissionBookNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportController.fillAdmissionBookNew
    // business logic not yet extracted for fillAdmissionBookNew — see eir::uir's module docs
    console.warn("fillAdmissionBookNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportController.clearDepartment
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportController.clearDepartment
  }
}
