import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtPaymentDetailReportControllerApi } from '../api/bht-payment-detail-report-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-payment-summary',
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
      <select id="dateBasis" formControlName="dateBasis">
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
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
      <select id="transactionType" formControlName="transactionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Deposit">Deposit</option>
        <option value="Payment">Payment</option>
      </select>
      <button type="button" (click)="generateReport()" [disabled]="submitting()">Generate </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryAdmissionTypeVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryAdmissionTypeVisible" />
      <label for="inwardBhtPaymentSummaryAdmissionTypeVisible">Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryAdmittedVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryAdmittedVisible" />
      <label for="inwardBhtPaymentSummaryAdmittedVisible">Admitted</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryDischargedVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryDischargedVisible" />
      <label for="inwardBhtPaymentSummaryDischargedVisible">Discharged</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryTypeVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryTypeVisible" />
      <label for="inwardBhtPaymentSummaryTypeVisible">Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryBillNoVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryBillNoVisible" />
      <label for="inwardBhtPaymentSummaryBillNoVisible">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryDateTimeVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryDateTimeVisible" />
      <label for="inwardBhtPaymentSummaryDateTimeVisible">Date / Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryPaymentMethodVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryPaymentMethodVisible" />
      <label for="inwardBhtPaymentSummaryPaymentMethodVisible">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryAmountVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryAmountVisible" />
      <label for="inwardBhtPaymentSummaryAmountVisible">Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryReferenceNoVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryReferenceNoVisible" />
      <label for="inwardBhtPaymentSummaryReferenceNoVisible">Reference No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentSummaryCreditCompanyVisible" type="checkbox" formControlName="inwardBhtPaymentSummaryCreditCompanyVisible" />
      <label for="inwardBhtPaymentSummaryCreditCompanyVisible">Credit Company</label>
      <button type="button" (click)="downloadBhtPaymentSummaryPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to bhtPaymentDetailReportController.reportRows not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryAdmissionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryDateTimeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryPaymentMethodVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryAmountVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryReferenceNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentSummaryCreditCompanyVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportBhtPaymentSummaryComponent implements OnInit {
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
    transactionType: [''],
    inwardBhtPaymentSummaryAdmissionTypeVisible: [false],
    inwardBhtPaymentSummaryAdmittedVisible: [false],
    inwardBhtPaymentSummaryDischargedVisible: [false],
    inwardBhtPaymentSummaryTypeVisible: [false],
    inwardBhtPaymentSummaryBillNoVisible: [false],
    inwardBhtPaymentSummaryDateTimeVisible: [false],
    inwardBhtPaymentSummaryPaymentMethodVisible: [false],
    inwardBhtPaymentSummaryAmountVisible: [false],
    inwardBhtPaymentSummaryReferenceNoVisible: [false],
    inwardBhtPaymentSummaryCreditCompanyVisible: [false],
  });


  protected bhtPaymentDetailReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null; transactionType: string | null; grandTotalPayments: number | null; grandTotalPostPayments: number | null; grandTotalCcSettlement: number | null; grandTotal: number | null; usedDepositMethods: PaymentMethod[]; usedPaymentMethods: PaymentMethod[]; usedPostPaymentMethods: PaymentMethod[] } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, paymentMethod: null, transactionType: null, grandTotalPayments: null, grandTotalPostPayments: null, grandTotalCcSettlement: null, grandTotal: null, usedDepositMethods: [], usedPaymentMethods: [], usedPostPaymentMethods: [] };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected userSettingsController: { inwardBhtPaymentSummaryAdmissionTypeVisible: boolean | null; inwardBhtPaymentSummaryAdmittedVisible: boolean | null; inwardBhtPaymentSummaryDischargedVisible: boolean | null; inwardBhtPaymentSummaryTypeVisible: boolean | null; inwardBhtPaymentSummaryBillNoVisible: boolean | null; inwardBhtPaymentSummaryDateTimeVisible: boolean | null; inwardBhtPaymentSummaryPaymentMethodVisible: boolean | null; inwardBhtPaymentSummaryAmountVisible: boolean | null; inwardBhtPaymentSummaryReferenceNoVisible: boolean | null; inwardBhtPaymentSummaryCreditCompanyVisible: boolean | null } = { inwardBhtPaymentSummaryAdmissionTypeVisible: null, inwardBhtPaymentSummaryAdmittedVisible: null, inwardBhtPaymentSummaryDischargedVisible: null, inwardBhtPaymentSummaryTypeVisible: null, inwardBhtPaymentSummaryBillNoVisible: null, inwardBhtPaymentSummaryDateTimeVisible: null, inwardBhtPaymentSummaryPaymentMethodVisible: null, inwardBhtPaymentSummaryAmountVisible: null, inwardBhtPaymentSummaryReferenceNoVisible: null, inwardBhtPaymentSummaryCreditCompanyVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtPaymentDetailReportControllerApi: BhtPaymentDetailReportControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtPaymentDetailReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.fromDate', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getToDate().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.toDate', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.dateBasis', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getTransactionType().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.transactionType = value; if (value != null) { this.form.patchValue({ transactionType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.transactionType', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryAdmissionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryAdmissionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryAdmissionTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryAdmissionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryAdmittedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryDischargedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryBillNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryDateTimeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryDateTimeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryDateTimeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryDateTimeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryPaymentMethodVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryPaymentMethodVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryPaymentMethodVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryPaymentMethodVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryAmountVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryAmountVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryAmountVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryAmountVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryReferenceNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryReferenceNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryReferenceNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryReferenceNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentSummaryCreditCompanyVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentSummaryCreditCompanyVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentSummaryCreditCompanyVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentSummaryCreditCompanyVisible', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getGrandTotalPayments().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.grandTotalPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.grandTotalPayments', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getGrandTotalPostPayments().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.grandTotalPostPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.grandTotalPostPayments', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getGrandTotalCcSettlement().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.grandTotalCcSettlement = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.grandTotalCcSettlement', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getGrandTotal().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.grandTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.grandTotal', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getUsedDepositMethods().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.usedDepositMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.usedDepositMethods', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getUsedPaymentMethods().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.usedPaymentMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.usedPaymentMethods', error); },
    });
    this.bhtPaymentDetailReportControllerApi.getUsedPostPaymentMethods().subscribe({
      next: (value) => { this.bhtPaymentDetailReportController.usedPostPaymentMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentDetailReportController.usedPostPaymentMethods', error); },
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
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtPaymentDetailReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadBhtPaymentSummaryPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtPaymentDetailReportController.downloadBhtPaymentSummaryPdf
    // business logic not yet extracted for downloadBhtPaymentSummaryPdf — see eir::uir's module docs
    console.warn("downloadBhtPaymentSummaryPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
