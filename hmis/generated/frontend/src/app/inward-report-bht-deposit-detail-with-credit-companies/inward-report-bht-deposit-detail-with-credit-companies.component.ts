import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtDepositDetailWithCreditCompaniesReportControllerApi } from '../api/bht-deposit-detail-with-credit-companies-report-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-deposit-detail-with-credit-companies',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateReport()" data-legacy-body>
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
      <select id="dateBasis" formControlName="dateBasis">
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
        <option value="paymentDate">Payment Date</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionStatus" formControlName="admissionStatus">
        @for (item of admissionStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="ALL">All</option>
        <option value="DEPOSIT">Inpatient Deposits</option>
        <option value="PAYMENT">Inpatient Payment</option>
        <option value="POST_FINAL">Post Final Bill Payments</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: title -->
      <button type="submit" [disabled]="submitting()">Generate</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcBhtNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcBhtNoVisible" />
      <label for="inwardBhtDepositDetailWithCcBhtNoVisible">BHT No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcPatientNameVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcPatientNameVisible" />
      <label for="inwardBhtDepositDetailWithCcPatientNameVisible">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcAdmissionTypeVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcAdmissionTypeVisible" />
      <label for="inwardBhtDepositDetailWithCcAdmissionTypeVisible">Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcAdmittedVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcAdmittedVisible" />
      <label for="inwardBhtDepositDetailWithCcAdmittedVisible">Admitted</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcDischargedVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcDischargedVisible" />
      <label for="inwardBhtDepositDetailWithCcDischargedVisible">Discharged</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcBillNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcBillNoVisible" />
      <label for="inwardBhtDepositDetailWithCcBillNoVisible">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcBillTypeVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcBillTypeVisible" />
      <label for="inwardBhtDepositDetailWithCcBillTypeVisible">Bill Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcDateTimeVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcDateTimeVisible" />
      <label for="inwardBhtDepositDetailWithCcDateTimeVisible">Date / Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcPaymentMethodVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcPaymentMethodVisible" />
      <label for="inwardBhtDepositDetailWithCcPaymentMethodVisible">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcAmountVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcAmountVisible" />
      <label for="inwardBhtDepositDetailWithCcAmountVisible">Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcReferenceNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcReferenceNoVisible" />
      <label for="inwardBhtDepositDetailWithCcReferenceNoVisible">Reference No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailWithCcCreditCompaniesVisible" type="checkbox" formControlName="inwardBhtDepositDetailWithCcCreditCompaniesVisible" />
      <label for="inwardBhtDepositDetailWithCcCreditCompaniesVisible">Credit Companies</label>
      <!-- TODO(widget): p:dataTable bound to bhtDepositDetailWithCreditCompaniesReportController.reportRows not emitted: table_attributes_unsupported (column:exportFunction, column:rendered) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcPatientNameVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcAdmissionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcBillTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcDateTimeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcPaymentMethodVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcAmountVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcReferenceNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailWithCcCreditCompaniesVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportBhtDepositDetailWithCreditCompaniesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dateBasis: [''],
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [''],
    inwardBhtDepositDetailWithCcBhtNoVisible: [false],
    inwardBhtDepositDetailWithCcPatientNameVisible: [false],
    inwardBhtDepositDetailWithCcAdmissionTypeVisible: [false],
    inwardBhtDepositDetailWithCcAdmittedVisible: [false],
    inwardBhtDepositDetailWithCcDischargedVisible: [false],
    inwardBhtDepositDetailWithCcBillNoVisible: [false],
    inwardBhtDepositDetailWithCcBillTypeVisible: [false],
    inwardBhtDepositDetailWithCcDateTimeVisible: [false],
    inwardBhtDepositDetailWithCcPaymentMethodVisible: [false],
    inwardBhtDepositDetailWithCcAmountVisible: [false],
    inwardBhtDepositDetailWithCcReferenceNoVisible: [false],
    inwardBhtDepositDetailWithCcCreditCompaniesVisible: [false],
  });


  protected bhtDepositDetailWithCreditCompaniesReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null; reportType: string | null; grandTotal: number | null; usedPaymentMethods: PaymentMethod[] } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, paymentMethod: null, reportType: null, grandTotal: null, usedPaymentMethods: [] };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected userSettingsController: { inwardBhtDepositDetailWithCcBhtNoVisible: boolean | null; inwardBhtDepositDetailWithCcPatientNameVisible: boolean | null; inwardBhtDepositDetailWithCcAdmissionTypeVisible: boolean | null; inwardBhtDepositDetailWithCcAdmittedVisible: boolean | null; inwardBhtDepositDetailWithCcDischargedVisible: boolean | null; inwardBhtDepositDetailWithCcBillNoVisible: boolean | null; inwardBhtDepositDetailWithCcBillTypeVisible: boolean | null; inwardBhtDepositDetailWithCcDateTimeVisible: boolean | null; inwardBhtDepositDetailWithCcPaymentMethodVisible: boolean | null; inwardBhtDepositDetailWithCcAmountVisible: boolean | null; inwardBhtDepositDetailWithCcReferenceNoVisible: boolean | null; inwardBhtDepositDetailWithCcCreditCompaniesVisible: boolean | null } = { inwardBhtDepositDetailWithCcBhtNoVisible: null, inwardBhtDepositDetailWithCcPatientNameVisible: null, inwardBhtDepositDetailWithCcAdmissionTypeVisible: null, inwardBhtDepositDetailWithCcAdmittedVisible: null, inwardBhtDepositDetailWithCcDischargedVisible: null, inwardBhtDepositDetailWithCcBillNoVisible: null, inwardBhtDepositDetailWithCcBillTypeVisible: null, inwardBhtDepositDetailWithCcDateTimeVisible: null, inwardBhtDepositDetailWithCcPaymentMethodVisible: null, inwardBhtDepositDetailWithCcAmountVisible: null, inwardBhtDepositDetailWithCcReferenceNoVisible: null, inwardBhtDepositDetailWithCcCreditCompaniesVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtDepositDetailWithCreditCompaniesReportControllerApi: BhtDepositDetailWithCreditCompaniesReportControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.fromDate', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getToDate().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.toDate', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.dateBasis', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getReportType().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.reportType', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcBhtNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcPatientNameVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcPatientNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcPatientNameVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcPatientNameVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcAdmissionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcAdmissionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcAdmissionTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcAdmissionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcAdmittedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcDischargedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcBillNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcBillTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcBillTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcBillTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcBillTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcDateTimeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcDateTimeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcDateTimeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcDateTimeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcPaymentMethodVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcPaymentMethodVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcPaymentMethodVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcPaymentMethodVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcAmountVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcAmountVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcAmountVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcAmountVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcReferenceNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcReferenceNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcReferenceNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcReferenceNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailWithCcCreditCompaniesVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailWithCcCreditCompaniesVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailWithCcCreditCompaniesVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailWithCcCreditCompaniesVisible', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getGrandTotal().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.grandTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.grandTotal', error); },
    });
    this.bhtDepositDetailWithCreditCompaniesReportControllerApi.getUsedPaymentMethods().subscribe({
      next: (value) => { this.bhtDepositDetailWithCreditCompaniesReportController.usedPaymentMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailWithCreditCompaniesReportController.usedPaymentMethods', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('admissionStatus', this.admissionStatusesOptions(), (item) => item.value);
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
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
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtDepositDetailWithCreditCompaniesReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
