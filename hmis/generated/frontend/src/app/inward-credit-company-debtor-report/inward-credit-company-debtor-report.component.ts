import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-credit-company-debtor-report',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Payment/Bill Date</option>
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
        <option value="finalBillCreatedAt">Final Bill Created Date</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionStatus" formControlName="admissionStatus">
        @for (item of admissionStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="aggregate">Aggregate (one row per bill)</option>
        <option value="individual">Individual (one row per settlement)</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admittingInstitution" formControlName="admittingInstitution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to admittingInstitution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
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
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="outstandingOnly" type="checkbox" formControlName="outstandingOnly" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="inwardCreditCompanyDebtors()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadCreditCompanyDebtorsExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="downloadCreditCompanyDebtorsPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.bills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.debtorSettlementItems not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to admittingInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardCreditCompanyDebtorReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [''],
    dateBasis: [''],
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [''],
    admittingInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    outstandingOnly: [false],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected inwardReportController1: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; reportType: string | null; outstandingOnly: boolean | null; paymentMethod: PaymentMethod | null; debtorBillTotal: number | null; debtorPaidTotal: number | null; debtorOutstandingTotal: number | null } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, reportType: null, outstandingOnly: null, paymentMethod: null, debtorBillTotal: null, debtorPaidTotal: null, debtorOutstandingTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportController1Api: InwardReportController1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportController1Api.getFromDate().subscribe({
      next: (value) => { this.inwardReportController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.fromDate', error); },
    });
    this.inwardReportController1Api.getToDate().subscribe({
      next: (value) => { this.inwardReportController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.toDate', error); },
    });
    this.inwardReportController1Api.getDateBasis().subscribe({
      next: (value) => { this.inwardReportController1.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.dateBasis', error); },
    });
    this.inwardReportController1Api.getAdmissionStatus().subscribe({
      next: (value) => { this.inwardReportController1.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.inwardReportController1Api.getReportType().subscribe({
      next: (value) => { this.inwardReportController1.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.reportType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardReportController1Api.getOutstandingOnly().subscribe({
      next: (value) => { this.inwardReportController1.outstandingOnly = value; /* TODO(read): scalar_control_not_proven: inwardReportController1.outstandingOnly */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.outstandingOnly', error); },
    });
    this.inwardReportController1Api.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController1.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.inwardReportController1Api.getDebtorBillTotal().subscribe({
      next: (value) => { this.inwardReportController1.debtorBillTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.debtorBillTotal', error); },
    });
    this.inwardReportController1Api.getDebtorPaidTotal().subscribe({
      next: (value) => { this.inwardReportController1.debtorPaidTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.debtorPaidTotal', error); },
    });
    this.inwardReportController1Api.getDebtorOutstandingTotal().subscribe({
      next: (value) => { this.inwardReportController1.debtorOutstandingTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReportController1.debtorOutstandingTotal', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('admissionStatus', this.admissionStatusesOptions(), (item) => item.value);
    this.defaultFirstOption('department', this.departmentsOfInstitutionAndSiteOptions(), (item) => item.value);
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected inwardCreditCompanyDebtors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.inwardCreditCompanyDebtors
    // business logic not yet extracted for inwardCreditCompanyDebtors — see eir::uir's module docs
    console.warn("inwardCreditCompanyDebtors: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadCreditCompanyDebtorsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.downloadCreditCompanyDebtorsExcel
    // business logic not yet extracted for downloadCreditCompanyDebtorsExcel — see eir::uir's module docs
    console.warn("downloadCreditCompanyDebtorsExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadCreditCompanyDebtorsPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.downloadCreditCompanyDebtorsPdf
    // business logic not yet extracted for downloadCreditCompanyDebtorsPdf — see eir::uir's module docs
    console.warn("downloadCreditCompanyDebtorsPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
