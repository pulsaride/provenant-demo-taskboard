import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-discharge-book',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label for="dateBasis">Date Basis</label>
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Created Date (default)</option>
        <option value="admissionDate">Admission Date</option>
      </select>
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
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dischargeDate" type="checkbox" formControlName="dischargeDate" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="checkbox" formControlName="bhtNo" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentMethord" type="checkbox" formControlName="paymentMethord" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="checkbox" formControlName="creditCompany" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="person" type="checkbox" formControlName="person" />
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidByPatient" type="checkbox" formControlName="paidByPatient" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditPaidAmount" type="checkbox" formControlName="creditPaidAmount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dueAmount" type="checkbox" formControlName="dueAmount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="calculatedAmount" type="checkbox" formControlName="calculatedAmount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="differentAmount" type="checkbox" formControlName="differentAmount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="developers" type="checkbox" formControlName="developers" (change)="ajax_developers_valueChange()" />
      <button type="button" (click)="fillDischargeBook()" [disabled]="submitting()">Fill Discharged All</button>
      <button type="button" (click)="fillDischargeBookPaymentNotFinalized()" [disabled]="submitting()">Fill Discharged and Payment Not Finalized </button>
      <button type="button" (click)="fillDischargeBookPaymentFinalized()" [disabled]="submitting()">Fill Discharged and Payment Finalized</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.patientEncounters not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <button type="button" routerLink="/inward-report-bht-income-by-caregories-bht">inward-report-bht-income-by-caregories-bht</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inwardReportController.clearDepartment()&#125; process=&#64;this update=dischBookCmbDept) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class DischargeBookComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dateBasis: [''],
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    dischargeDate: [false],
    bhtNo: [false],
    paymentMethord: [false],
    creditCompany: [false],
    person: [false],
    room: [false],
    refDoctor: [false],
    addmitDetails: [false],
    billedBy: [false],
    finalBillTotal: [false],
    paidByPatient: [false],
    creditPaidAmount: [false],
    dueAmount: [false],
    calculatedAmount: [false],
    differentAmount: [false],
    developers: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; dateBasis: string | null; dischargeDate: boolean | null; bhtNo: boolean | null; paymentMethord: boolean | null; creditCompany: boolean | null; person: boolean | null; room: boolean | null; refDoctor: boolean | null; addmitDetails: boolean | null; billedBy: boolean | null; finalBillTotal: boolean | null; paidByPatient: boolean | null; creditPaidAmount: boolean | null; dueAmount: boolean | null; calculatedAmount: boolean | null; differentAmount: boolean | null; developers: boolean | null; total: number | null; patientPaidTotal: number | null; ccPaidTotal: number | null; dueTotal: number | null; calTotal: number | null } = { fromDate: null, toDate: null, paymentMethod: null, dateBasis: null, dischargeDate: null, bhtNo: null, paymentMethord: null, creditCompany: null, person: null, room: null, refDoctor: null, addmitDetails: null, billedBy: null, finalBillTotal: null, paidByPatient: null, creditPaidAmount: null, dueAmount: null, calculatedAmount: null, differentAmount: null, developers: null, total: null, patientPaidTotal: null, ccPaidTotal: null, dueTotal: null, calTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/discharge_book.xhtml@11444)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.dateBasis', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardReportControllerApi.getDischargeDate().subscribe({
      next: (value) => { this.inwardReportController.dischargeDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.dischargeDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.dischargeDate', error); },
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
    this.inwardReportControllerApi.getPaidByPatient().subscribe({
      next: (value) => { this.inwardReportController.paidByPatient = value; /* TODO(read): scalar_control_not_proven: inwardReportController.paidByPatient */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.paidByPatient', error); },
    });
    this.inwardReportControllerApi.getCreditPaidAmount().subscribe({
      next: (value) => { this.inwardReportController.creditPaidAmount = value; /* TODO(read): scalar_control_not_proven: inwardReportController.creditPaidAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.creditPaidAmount', error); },
    });
    this.inwardReportControllerApi.getDueAmount().subscribe({
      next: (value) => { this.inwardReportController.dueAmount = value; /* TODO(read): scalar_control_not_proven: inwardReportController.dueAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.dueAmount', error); },
    });
    this.inwardReportControllerApi.getCalculatedAmount().subscribe({
      next: (value) => { this.inwardReportController.calculatedAmount = value; /* TODO(read): scalar_control_not_proven: inwardReportController.calculatedAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.calculatedAmount', error); },
    });
    this.inwardReportControllerApi.getDifferentAmount().subscribe({
      next: (value) => { this.inwardReportController.differentAmount = value; /* TODO(read): scalar_control_not_proven: inwardReportController.differentAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.differentAmount', error); },
    });
    this.inwardReportControllerApi.getDevelopers().subscribe({
      next: (value) => { this.inwardReportController.developers = value; /* TODO(read): scalar_control_not_proven: inwardReportController.developers */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.developers', error); },
    });
    this.inwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.inwardReportController.total = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.total', error); },
    });
    this.inwardReportControllerApi.getPatientPaidTotal().subscribe({
      next: (value) => { this.inwardReportController.patientPaidTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.patientPaidTotal', error); },
    });
    this.inwardReportControllerApi.getCcPaidTotal().subscribe({
      next: (value) => { this.inwardReportController.ccPaidTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.ccPaidTotal', error); },
    });
    this.inwardReportControllerApi.getDueTotal().subscribe({
      next: (value) => { this.inwardReportController.dueTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.dueTotal', error); },
    });
    this.inwardReportControllerApi.getCalTotal().subscribe({
      next: (value) => { this.inwardReportController.calTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController.calTotal', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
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

  protected fillDischargeBook(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardReportController.fillDischargeBook
    // business logic not yet extracted for fillDischargeBook — see eir::uir's module docs
    console.warn("fillDischargeBook: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDischargeBookPaymentNotFinalized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardReportController.fillDischargeBookPaymentNotFinalized
    // business logic not yet extracted for fillDischargeBookPaymentNotFinalized — see eir::uir's module docs
    console.warn("fillDischargeBookPaymentNotFinalized: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDischargeBookPaymentFinalized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardReportController.fillDischargeBookPaymentFinalized
    // business logic not yet extracted for fillDischargeBookPaymentFinalized — see eir::uir's module docs
    console.warn("fillDischargeBookPaymentFinalized: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportController.clearDepartment
  }

  protected ajax_developers_valueChange(): void {
    if (this.form.controls['developers'].invalid) {
      this.form.controls['developers'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportController.listnerDeveloperCheckBox
  }
}
