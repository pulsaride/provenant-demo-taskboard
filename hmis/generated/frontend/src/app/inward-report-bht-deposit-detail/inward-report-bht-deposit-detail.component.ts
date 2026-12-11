import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { BhtDepositDetailReportControllerApi } from '../api/bht-deposit-detail-report-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-deposit-detail',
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
      <button type="button" (click)="generateReport()" [disabled]="submitting()">Generate</button>
      <button type="button" (click)="downloadPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailBillNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailBillNoVisible" />
      <label for="inwardBhtDepositDetailBillNoVisible">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailBillTypeVisible" type="checkbox" formControlName="inwardBhtDepositDetailBillTypeVisible" />
      <label for="inwardBhtDepositDetailBillTypeVisible">Bill Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailBhtNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailBhtNoVisible" />
      <label for="inwardBhtDepositDetailBhtNoVisible">BHT No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailPatientNameVisible" type="checkbox" formControlName="inwardBhtDepositDetailPatientNameVisible" />
      <label for="inwardBhtDepositDetailPatientNameVisible">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailAdmissionTypeVisible" type="checkbox" formControlName="inwardBhtDepositDetailAdmissionTypeVisible" />
      <label for="inwardBhtDepositDetailAdmissionTypeVisible">Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailAdmittedVisible" type="checkbox" formControlName="inwardBhtDepositDetailAdmittedVisible" />
      <label for="inwardBhtDepositDetailAdmittedVisible">Admitted</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailDischargedVisible" type="checkbox" formControlName="inwardBhtDepositDetailDischargedVisible" />
      <label for="inwardBhtDepositDetailDischargedVisible">Discharged</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailDateTimeVisible" type="checkbox" formControlName="inwardBhtDepositDetailDateTimeVisible" />
      <label for="inwardBhtDepositDetailDateTimeVisible">Date / Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailPaymentMethodVisible" type="checkbox" formControlName="inwardBhtDepositDetailPaymentMethodVisible" />
      <label for="inwardBhtDepositDetailPaymentMethodVisible">Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailAmountVisible" type="checkbox" formControlName="inwardBhtDepositDetailAmountVisible" />
      <label for="inwardBhtDepositDetailAmountVisible">Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtDepositDetailReferenceNoVisible" type="checkbox" formControlName="inwardBhtDepositDetailReferenceNoVisible" />
      <label for="inwardBhtDepositDetailReferenceNoVisible">Reference No</label>
      <!-- TODO(widget): p:dataTable bound to bhtDepositDetailReportController.reportRows not emitted: table_attributes_unsupported (column:rendered, columns) -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      @for (pm of bhtDepositDetailReportController.usedPaymentMethods; track $index) {
      <!-- TODO(widget): output bound to pm.label not emitted: read_property_of_non_record -->
      }
      <!-- TODO(widget): ui:repeat bound to bhtDepositDetailReportController.reportRows not emitted: endpoint_not_available -->
      <span>{{ displayValues.grandTotal }}</span>
      @for (pm of bhtDepositDetailReportController.usedPaymentMethods; track $index) {
      }
      <span>{{ displayValues.processedAt }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailBillTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailPatientNameVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailAdmissionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailDateTimeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailPaymentMethodVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailAmountVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtDepositDetailReferenceNoVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportBhtDepositDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; grandTotal: number; processedAt: string } = { fromDate: '', toDate: '', grandTotal: 0, processedAt: '' };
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
    inwardBhtDepositDetailBillNoVisible: [false],
    inwardBhtDepositDetailBillTypeVisible: [false],
    inwardBhtDepositDetailBhtNoVisible: [false],
    inwardBhtDepositDetailPatientNameVisible: [false],
    inwardBhtDepositDetailAdmissionTypeVisible: [false],
    inwardBhtDepositDetailAdmittedVisible: [false],
    inwardBhtDepositDetailDischargedVisible: [false],
    inwardBhtDepositDetailDateTimeVisible: [false],
    inwardBhtDepositDetailPaymentMethodVisible: [false],
    inwardBhtDepositDetailAmountVisible: [false],
    inwardBhtDepositDetailReferenceNoVisible: [false],
  });


  protected bhtDepositDetailReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null; reportType: string | null; usedPaymentMethods: PaymentMethod[]; grandTotal: number | null; processedAt: string | null } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, paymentMethod: null, reportType: null, usedPaymentMethods: [], grandTotal: null, processedAt: null };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected userSettingsController: { inwardBhtDepositDetailBillNoVisible: boolean | null; inwardBhtDepositDetailBillTypeVisible: boolean | null; inwardBhtDepositDetailBhtNoVisible: boolean | null; inwardBhtDepositDetailPatientNameVisible: boolean | null; inwardBhtDepositDetailAdmissionTypeVisible: boolean | null; inwardBhtDepositDetailAdmittedVisible: boolean | null; inwardBhtDepositDetailDischargedVisible: boolean | null; inwardBhtDepositDetailDateTimeVisible: boolean | null; inwardBhtDepositDetailPaymentMethodVisible: boolean | null; inwardBhtDepositDetailAmountVisible: boolean | null; inwardBhtDepositDetailReferenceNoVisible: boolean | null } = { inwardBhtDepositDetailBillNoVisible: null, inwardBhtDepositDetailBillTypeVisible: null, inwardBhtDepositDetailBhtNoVisible: null, inwardBhtDepositDetailPatientNameVisible: null, inwardBhtDepositDetailAdmissionTypeVisible: null, inwardBhtDepositDetailAdmittedVisible: null, inwardBhtDepositDetailDischargedVisible: null, inwardBhtDepositDetailDateTimeVisible: null, inwardBhtDepositDetailPaymentMethodVisible: null, inwardBhtDepositDetailAmountVisible: null, inwardBhtDepositDetailReferenceNoVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly bhtDepositDetailReportControllerApi: BhtDepositDetailReportControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtDepositDetailReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.fromDate', error); },
    });
    this.bhtDepositDetailReportControllerApi.getToDate().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.toDate', error); },
    });
    this.bhtDepositDetailReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.dateBasis', error); },
    });
    this.bhtDepositDetailReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.bhtDepositDetailReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.bhtDepositDetailReportControllerApi.getReportType().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.reportType', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailBillNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailBillTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailBillTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailBillTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailBillTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailBhtNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailPatientNameVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailPatientNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailPatientNameVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailPatientNameVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailAdmissionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailAdmissionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailAdmissionTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailAdmissionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailAdmittedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailDischargedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailDateTimeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailDateTimeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailDateTimeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailDateTimeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailPaymentMethodVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailPaymentMethodVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailPaymentMethodVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailPaymentMethodVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailAmountVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailAmountVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailAmountVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailAmountVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtDepositDetailReferenceNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtDepositDetailReferenceNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtDepositDetailReferenceNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtDepositDetailReferenceNoVisible', error); },
    });
    this.bhtDepositDetailReportControllerApi.getUsedPaymentMethods().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.usedPaymentMethods = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.usedPaymentMethods', error); },
    });
    this.bhtDepositDetailReportControllerApi.getGrandTotal().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.grandTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.grandTotal', error); },
    });
    this.bhtDepositDetailReportControllerApi.getProcessedAt().subscribe({
      next: (value) => { this.bhtDepositDetailReportController.processedAt = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtDepositDetailReportController.processedAt', error); },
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
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtDepositDetailReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtDepositDetailReportController.downloadPdf
    // business logic not yet extracted for downloadPdf — see eir::uir's module docs
    console.warn("downloadPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
