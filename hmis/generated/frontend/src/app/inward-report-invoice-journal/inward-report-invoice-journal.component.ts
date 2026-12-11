import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardInvoiceJournalControllerApi } from '../api/inward-invoice-journal-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { AdmissionStatus, InwardChargeType, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-invoice-journal',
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
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_valueChange()">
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
      <button type="submit" [disabled]="submitting()">Generate</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalBhtNoVisible" type="checkbox" formControlName="inwardInvoiceJournalBhtNoVisible" />
      <label for="inwardInvoiceJournalBhtNoVisible">BHT No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalPatientNameVisible" type="checkbox" formControlName="inwardInvoiceJournalPatientNameVisible" />
      <label for="inwardInvoiceJournalPatientNameVisible">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalAdmittedVisible" type="checkbox" formControlName="inwardInvoiceJournalAdmittedVisible" />
      <label for="inwardInvoiceJournalAdmittedVisible">Admitted</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalDischargedVisible" type="checkbox" formControlName="inwardInvoiceJournalDischargedVisible" />
      <label for="inwardInvoiceJournalDischargedVisible">Discharged</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalFinalBillNoVisible" type="checkbox" formControlName="inwardInvoiceJournalFinalBillNoVisible" />
      <label for="inwardInvoiceJournalFinalBillNoVisible">Final Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalAdmissionTypeVisible" type="checkbox" formControlName="inwardInvoiceJournalAdmissionTypeVisible" />
      <label for="inwardInvoiceJournalAdmissionTypeVisible">Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalTotalFinalPaymentVisible" type="checkbox" formControlName="inwardInvoiceJournalTotalFinalPaymentVisible" />
      <label for="inwardInvoiceJournalTotalFinalPaymentVisible">Total Final Payment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalTotalDepositVisible" type="checkbox" formControlName="inwardInvoiceJournalTotalDepositVisible" />
      <label for="inwardInvoiceJournalTotalDepositVisible">Total Deposit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalCreditSettlementVisible" type="checkbox" formControlName="inwardInvoiceJournalCreditSettlementVisible" />
      <label for="inwardInvoiceJournalCreditSettlementVisible">Credit Settlement</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalCreditCompanyDueVisible" type="checkbox" formControlName="inwardInvoiceJournalCreditCompanyDueVisible" />
      <label for="inwardInvoiceJournalCreditCompanyDueVisible">Credit Company Due</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardInvoiceJournalCreditCompanyNameVisible" type="checkbox" formControlName="inwardInvoiceJournalCreditCompanyNameVisible" />
      <label for="inwardInvoiceJournalCreditCompanyNameVisible">Credit Company</label>
      <!-- TODO(widget): p:dataTable bound to inwardInvoiceJournalController.reportRows not emitted: table_attributes_unsupported (column:rendered, columns) -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalPatientNameVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalFinalBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalAdmissionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalTotalFinalPaymentVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalTotalDepositVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalCreditSettlementVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalCreditCompanyDueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardInvoiceJournalCreditCompanyNameVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportInvoiceJournalComponent implements OnInit {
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
    inwardInvoiceJournalBhtNoVisible: [false],
    inwardInvoiceJournalPatientNameVisible: [false],
    inwardInvoiceJournalAdmittedVisible: [false],
    inwardInvoiceJournalDischargedVisible: [false],
    inwardInvoiceJournalFinalBillNoVisible: [false],
    inwardInvoiceJournalAdmissionTypeVisible: [false],
    inwardInvoiceJournalTotalFinalPaymentVisible: [false],
    inwardInvoiceJournalTotalDepositVisible: [false],
    inwardInvoiceJournalCreditSettlementVisible: [false],
    inwardInvoiceJournalCreditCompanyDueVisible: [false],
    inwardInvoiceJournalCreditCompanyNameVisible: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected inwardInvoiceJournalController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null; allChargeTypes: InwardChargeType[]; grandTotalDiscount: number | null; grandTotalChargeTypeDiscount: number | null; grandTotalBillLevelDiscount: number | null; grandTotalServiceCharge: number | null; grandTotalGross: number | null; grandTotalAdjustment: number | null; grandTotalCharges: number | null; grandTotalFinalPayment: number | null; grandTotalDeposit: number | null; grandTotalCreditSettlement: number | null; grandTotalCreditCompanyDue: number | null } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, paymentMethod: null, allChargeTypes: [], grandTotalDiscount: null, grandTotalChargeTypeDiscount: null, grandTotalBillLevelDiscount: null, grandTotalServiceCharge: null, grandTotalGross: null, grandTotalAdjustment: null, grandTotalCharges: null, grandTotalFinalPayment: null, grandTotalDeposit: null, grandTotalCreditSettlement: null, grandTotalCreditCompanyDue: null };

  protected userSettingsController: { inwardInvoiceJournalBhtNoVisible: boolean | null; inwardInvoiceJournalPatientNameVisible: boolean | null; inwardInvoiceJournalAdmittedVisible: boolean | null; inwardInvoiceJournalDischargedVisible: boolean | null; inwardInvoiceJournalFinalBillNoVisible: boolean | null; inwardInvoiceJournalAdmissionTypeVisible: boolean | null; inwardInvoiceJournalTotalFinalPaymentVisible: boolean | null; inwardInvoiceJournalTotalDepositVisible: boolean | null; inwardInvoiceJournalCreditSettlementVisible: boolean | null; inwardInvoiceJournalCreditCompanyDueVisible: boolean | null; inwardInvoiceJournalCreditCompanyNameVisible: boolean | null } = { inwardInvoiceJournalBhtNoVisible: null, inwardInvoiceJournalPatientNameVisible: null, inwardInvoiceJournalAdmittedVisible: null, inwardInvoiceJournalDischargedVisible: null, inwardInvoiceJournalFinalBillNoVisible: null, inwardInvoiceJournalAdmissionTypeVisible: null, inwardInvoiceJournalTotalFinalPaymentVisible: null, inwardInvoiceJournalTotalDepositVisible: null, inwardInvoiceJournalCreditSettlementVisible: null, inwardInvoiceJournalCreditCompanyDueVisible: null, inwardInvoiceJournalCreditCompanyNameVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardInvoiceJournalControllerApi: InwardInvoiceJournalControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardInvoiceJournalControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.fromDate', error); },
    });
    this.inwardInvoiceJournalControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.toDate', error); },
    });
    this.inwardInvoiceJournalControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.dateBasis', error); },
    });
    this.inwardInvoiceJournalControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.inwardInvoiceJournalControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalBhtNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalPatientNameVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalPatientNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalPatientNameVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalPatientNameVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalAdmittedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalDischargedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalFinalBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalFinalBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalFinalBillNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalFinalBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalAdmissionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalAdmissionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalAdmissionTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalAdmissionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalTotalFinalPaymentVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalTotalFinalPaymentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalTotalFinalPaymentVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalTotalFinalPaymentVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalTotalDepositVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalTotalDepositVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalTotalDepositVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalTotalDepositVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalCreditSettlementVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalCreditSettlementVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalCreditSettlementVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalCreditSettlementVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalCreditCompanyDueVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalCreditCompanyDueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalCreditCompanyDueVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalCreditCompanyDueVisible', error); },
    });
    this.userSettingsControllerApi.getInwardInvoiceJournalCreditCompanyNameVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardInvoiceJournalCreditCompanyNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardInvoiceJournalCreditCompanyNameVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardInvoiceJournalCreditCompanyNameVisible', error); },
    });
    this.inwardInvoiceJournalControllerApi.getAllChargeTypes().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.allChargeTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.allChargeTypes', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalDiscount().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalDiscount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalDiscount', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalChargeTypeDiscount().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalChargeTypeDiscount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalChargeTypeDiscount', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalBillLevelDiscount().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalBillLevelDiscount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalBillLevelDiscount', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalServiceCharge().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalServiceCharge = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalServiceCharge', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalGross().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalGross = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalGross', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalAdjustment().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalAdjustment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalAdjustment', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalCharges().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalCharges = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalCharges', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalFinalPayment().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalFinalPayment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalFinalPayment', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalDeposit().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalDeposit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalDeposit', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalCreditSettlement().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalCreditSettlement = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalCreditSettlement', error); },
    });
    this.inwardInvoiceJournalControllerApi.getGrandTotalCreditCompanyDue().subscribe({
      next: (value) => { this.inwardInvoiceJournalController.grandTotalCreditCompanyDue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardInvoiceJournalController.grandTotalCreditCompanyDue', error); },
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
    // TODO(call): form_in_place_not_proven:other_bean_written: inwardInvoiceJournalController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardInvoiceJournalController.onInstitutionChange
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardInvoiceJournalController.onSiteChange
  }
}
