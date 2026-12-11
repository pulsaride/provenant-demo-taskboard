import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtPaymentSummaryReportControllerApi } from '../api/bht-payment-summary-report-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-payment-detail',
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
      <button type="submit" [disabled]="submitting()">Generate </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailBhtNoVisible" type="checkbox" formControlName="inwardBhtPaymentDetailBhtNoVisible" />
      <label for="inwardBhtPaymentDetailBhtNoVisible">BHT No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPatientNameVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPatientNameVisible" />
      <label for="inwardBhtPaymentDetailPatientNameVisible">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailAdmissionTypeVisible" type="checkbox" formControlName="inwardBhtPaymentDetailAdmissionTypeVisible" />
      <label for="inwardBhtPaymentDetailAdmissionTypeVisible">Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailAdmittedVisible" type="checkbox" formControlName="inwardBhtPaymentDetailAdmittedVisible" />
      <label for="inwardBhtPaymentDetailAdmittedVisible">Admitted</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailDischargedVisible" type="checkbox" formControlName="inwardBhtPaymentDetailDischargedVisible" />
      <label for="inwardBhtPaymentDetailDischargedVisible">Discharged</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailDepositCashVisible" type="checkbox" formControlName="inwardBhtPaymentDetailDepositCashVisible" />
      <label for="inwardBhtPaymentDetailDepositCashVisible">Deposit Cash</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailDepositCardVisible" type="checkbox" formControlName="inwardBhtPaymentDetailDepositCardVisible" />
      <label for="inwardBhtPaymentDetailDepositCardVisible">Deposit Card</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailDepositOtherVisible" type="checkbox" formControlName="inwardBhtPaymentDetailDepositOtherVisible" />
      <label for="inwardBhtPaymentDetailDepositOtherVisible">Deposit Other</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalDepositsVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalDepositsVisible" />
      <label for="inwardBhtPaymentDetailTotalDepositsVisible">Total Deposits</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPaymentCashVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPaymentCashVisible" />
      <label for="inwardBhtPaymentDetailPaymentCashVisible">Payment Cash</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPaymentCardVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPaymentCardVisible" />
      <label for="inwardBhtPaymentDetailPaymentCardVisible">Payment Card</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPaymentCreditVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPaymentCreditVisible" />
      <label for="inwardBhtPaymentDetailPaymentCreditVisible">Payment Credit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPaymentOtherVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPaymentOtherVisible" />
      <label for="inwardBhtPaymentDetailPaymentOtherVisible">Payment Other</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalPaymentsVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalPaymentsVisible" />
      <label for="inwardBhtPaymentDetailTotalPaymentsVisible">Total Payments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPostPaymentCashVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPostPaymentCashVisible" />
      <label for="inwardBhtPaymentDetailPostPaymentCashVisible">Post Payment Cash</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPostPaymentCardVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPostPaymentCardVisible" />
      <label for="inwardBhtPaymentDetailPostPaymentCardVisible">Post Payment Card</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPostPaymentCreditVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPostPaymentCreditVisible" />
      <label for="inwardBhtPaymentDetailPostPaymentCreditVisible">Post Payment Credit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailPostPaymentOtherVisible" type="checkbox" formControlName="inwardBhtPaymentDetailPostPaymentOtherVisible" />
      <label for="inwardBhtPaymentDetailPostPaymentOtherVisible">Post Payment Other</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalPostPaymentsVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalPostPaymentsVisible" />
      <label for="inwardBhtPaymentDetailTotalPostPaymentsVisible">Total Post Payments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailGrandTotalVisible" type="checkbox" formControlName="inwardBhtPaymentDetailGrandTotalVisible" />
      <label for="inwardBhtPaymentDetailGrandTotalVisible">Grand Total</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalCreditBilledVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalCreditBilledVisible" />
      <label for="inwardBhtPaymentDetailTotalCreditBilledVisible">Total Credit Billed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailCreditSettledVisible" type="checkbox" formControlName="inwardBhtPaymentDetailCreditSettledVisible" />
      <label for="inwardBhtPaymentDetailCreditSettledVisible">Credit Settled</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailCreditBalanceVisible" type="checkbox" formControlName="inwardBhtPaymentDetailCreditBalanceVisible" />
      <label for="inwardBhtPaymentDetailCreditBalanceVisible">Credit Balance</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailCreditCompanyVisible" type="checkbox" formControlName="inwardBhtPaymentDetailCreditCompanyVisible" />
      <label for="inwardBhtPaymentDetailCreditCompanyVisible">Credit Company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailFinalBillNoVisible" type="checkbox" formControlName="inwardBhtPaymentDetailFinalBillNoVisible" />
      <label for="inwardBhtPaymentDetailFinalBillNoVisible">Final Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalBillValueVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalBillValueVisible" />
      <label for="inwardBhtPaymentDetailTotalBillValueVisible">Total Bill Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardBhtPaymentDetailTotalBalanceVisible" type="checkbox" formControlName="inwardBhtPaymentDetailTotalBalanceVisible" />
      <label for="inwardBhtPaymentDetailTotalBalanceVisible">Total Balance</label>
      <!-- TODO(widget): p:dataTable bound to bhtPaymentSummaryReportController.reportRows not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPatientNameVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailAdmissionTypeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailDepositCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailDepositCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailDepositOtherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalDepositsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPaymentCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPaymentCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPaymentCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPaymentOtherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalPaymentsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPostPaymentCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPostPaymentCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPostPaymentCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailPostPaymentOtherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalPostPaymentsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailGrandTotalVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalCreditBilledVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailCreditSettledVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailCreditBalanceVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailCreditCompanyVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailFinalBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalBillValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblReport panelColumnToggler) bound to inwardBhtPaymentDetailTotalBalanceVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportBhtPaymentDetailComponent implements OnInit {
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
    inwardBhtPaymentDetailBhtNoVisible: [false],
    inwardBhtPaymentDetailPatientNameVisible: [false],
    inwardBhtPaymentDetailAdmissionTypeVisible: [false],
    inwardBhtPaymentDetailAdmittedVisible: [false],
    inwardBhtPaymentDetailDischargedVisible: [false],
    inwardBhtPaymentDetailDepositCashVisible: [false],
    inwardBhtPaymentDetailDepositCardVisible: [false],
    inwardBhtPaymentDetailDepositOtherVisible: [false],
    inwardBhtPaymentDetailTotalDepositsVisible: [false],
    inwardBhtPaymentDetailPaymentCashVisible: [false],
    inwardBhtPaymentDetailPaymentCardVisible: [false],
    inwardBhtPaymentDetailPaymentCreditVisible: [false],
    inwardBhtPaymentDetailPaymentOtherVisible: [false],
    inwardBhtPaymentDetailTotalPaymentsVisible: [false],
    inwardBhtPaymentDetailPostPaymentCashVisible: [false],
    inwardBhtPaymentDetailPostPaymentCardVisible: [false],
    inwardBhtPaymentDetailPostPaymentCreditVisible: [false],
    inwardBhtPaymentDetailPostPaymentOtherVisible: [false],
    inwardBhtPaymentDetailTotalPostPaymentsVisible: [false],
    inwardBhtPaymentDetailGrandTotalVisible: [false],
    inwardBhtPaymentDetailTotalCreditBilledVisible: [false],
    inwardBhtPaymentDetailCreditSettledVisible: [false],
    inwardBhtPaymentDetailCreditBalanceVisible: [false],
    inwardBhtPaymentDetailCreditCompanyVisible: [false],
    inwardBhtPaymentDetailFinalBillNoVisible: [false],
    inwardBhtPaymentDetailTotalBillValueVisible: [false],
    inwardBhtPaymentDetailTotalBalanceVisible: [false],
  });


  protected bhtPaymentSummaryReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null; grandTotalDepositCash: number | null; grandTotalDepositCard: number | null; grandTotalDepositOther: number | null; grandTotalDeposits: number | null; grandTotalPaymentCash: number | null; grandTotalPaymentCard: number | null; grandTotalPaymentCredit: number | null; grandTotalPaymentOther: number | null; grandTotalPayments: number | null; grandTotalPostFinalCash: number | null; grandTotalPostFinalCard: number | null; grandTotalPostFinalCredit: number | null; grandTotalPostFinalOther: number | null; grandTotalPostFinalPayments: number | null; grandTotalAllMoneyIn: number | null; grandTotalCreditBilled: number | null; grandTotalCreditSettlement: number | null; grandTotalCreditBalance: number | null; grandTotalFinalBills: number | null; grandTotalBalance: number | null } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, paymentMethod: null, grandTotalDepositCash: null, grandTotalDepositCard: null, grandTotalDepositOther: null, grandTotalDeposits: null, grandTotalPaymentCash: null, grandTotalPaymentCard: null, grandTotalPaymentCredit: null, grandTotalPaymentOther: null, grandTotalPayments: null, grandTotalPostFinalCash: null, grandTotalPostFinalCard: null, grandTotalPostFinalCredit: null, grandTotalPostFinalOther: null, grandTotalPostFinalPayments: null, grandTotalAllMoneyIn: null, grandTotalCreditBilled: null, grandTotalCreditSettlement: null, grandTotalCreditBalance: null, grandTotalFinalBills: null, grandTotalBalance: null };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsWithoutCredit: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsWithoutCredit: [] };

  protected userSettingsController: { inwardBhtPaymentDetailBhtNoVisible: boolean | null; inwardBhtPaymentDetailPatientNameVisible: boolean | null; inwardBhtPaymentDetailAdmissionTypeVisible: boolean | null; inwardBhtPaymentDetailAdmittedVisible: boolean | null; inwardBhtPaymentDetailDischargedVisible: boolean | null; inwardBhtPaymentDetailDepositCashVisible: boolean | null; inwardBhtPaymentDetailDepositCardVisible: boolean | null; inwardBhtPaymentDetailDepositOtherVisible: boolean | null; inwardBhtPaymentDetailTotalDepositsVisible: boolean | null; inwardBhtPaymentDetailPaymentCashVisible: boolean | null; inwardBhtPaymentDetailPaymentCardVisible: boolean | null; inwardBhtPaymentDetailPaymentCreditVisible: boolean | null; inwardBhtPaymentDetailPaymentOtherVisible: boolean | null; inwardBhtPaymentDetailTotalPaymentsVisible: boolean | null; inwardBhtPaymentDetailPostPaymentCashVisible: boolean | null; inwardBhtPaymentDetailPostPaymentCardVisible: boolean | null; inwardBhtPaymentDetailPostPaymentCreditVisible: boolean | null; inwardBhtPaymentDetailPostPaymentOtherVisible: boolean | null; inwardBhtPaymentDetailTotalPostPaymentsVisible: boolean | null; inwardBhtPaymentDetailGrandTotalVisible: boolean | null; inwardBhtPaymentDetailTotalCreditBilledVisible: boolean | null; inwardBhtPaymentDetailCreditSettledVisible: boolean | null; inwardBhtPaymentDetailCreditBalanceVisible: boolean | null; inwardBhtPaymentDetailCreditCompanyVisible: boolean | null; inwardBhtPaymentDetailFinalBillNoVisible: boolean | null; inwardBhtPaymentDetailTotalBillValueVisible: boolean | null; inwardBhtPaymentDetailTotalBalanceVisible: boolean | null } = { inwardBhtPaymentDetailBhtNoVisible: null, inwardBhtPaymentDetailPatientNameVisible: null, inwardBhtPaymentDetailAdmissionTypeVisible: null, inwardBhtPaymentDetailAdmittedVisible: null, inwardBhtPaymentDetailDischargedVisible: null, inwardBhtPaymentDetailDepositCashVisible: null, inwardBhtPaymentDetailDepositCardVisible: null, inwardBhtPaymentDetailDepositOtherVisible: null, inwardBhtPaymentDetailTotalDepositsVisible: null, inwardBhtPaymentDetailPaymentCashVisible: null, inwardBhtPaymentDetailPaymentCardVisible: null, inwardBhtPaymentDetailPaymentCreditVisible: null, inwardBhtPaymentDetailPaymentOtherVisible: null, inwardBhtPaymentDetailTotalPaymentsVisible: null, inwardBhtPaymentDetailPostPaymentCashVisible: null, inwardBhtPaymentDetailPostPaymentCardVisible: null, inwardBhtPaymentDetailPostPaymentCreditVisible: null, inwardBhtPaymentDetailPostPaymentOtherVisible: null, inwardBhtPaymentDetailTotalPostPaymentsVisible: null, inwardBhtPaymentDetailGrandTotalVisible: null, inwardBhtPaymentDetailTotalCreditBilledVisible: null, inwardBhtPaymentDetailCreditSettledVisible: null, inwardBhtPaymentDetailCreditBalanceVisible: null, inwardBhtPaymentDetailCreditCompanyVisible: null, inwardBhtPaymentDetailFinalBillNoVisible: null, inwardBhtPaymentDetailTotalBillValueVisible: null, inwardBhtPaymentDetailTotalBalanceVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtPaymentSummaryReportControllerApi: BhtPaymentSummaryReportControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtPaymentSummaryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.fromDate', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.toDate', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.dateBasis', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailBhtNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPatientNameVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPatientNameVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPatientNameVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPatientNameVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailAdmissionTypeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailAdmissionTypeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailAdmissionTypeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailAdmissionTypeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailAdmittedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailDischargedVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailDepositCashVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailDepositCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailDepositCashVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailDepositCashVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailDepositCardVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailDepositCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailDepositCardVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailDepositCardVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailDepositOtherVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailDepositOtherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailDepositOtherVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailDepositOtherVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalDepositsVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalDepositsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalDepositsVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalDepositsVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPaymentCashVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPaymentCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPaymentCashVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPaymentCashVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPaymentCardVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPaymentCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPaymentCardVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPaymentCardVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPaymentCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPaymentCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPaymentCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPaymentCreditVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPaymentOtherVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPaymentOtherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPaymentOtherVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPaymentOtherVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalPaymentsVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalPaymentsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalPaymentsVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalPaymentsVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPostPaymentCashVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPostPaymentCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPostPaymentCashVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPostPaymentCashVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPostPaymentCardVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPostPaymentCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPostPaymentCardVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPostPaymentCardVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPostPaymentCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPostPaymentCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPostPaymentCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPostPaymentCreditVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailPostPaymentOtherVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailPostPaymentOtherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailPostPaymentOtherVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailPostPaymentOtherVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalPostPaymentsVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalPostPaymentsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalPostPaymentsVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalPostPaymentsVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailGrandTotalVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailGrandTotalVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailGrandTotalVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailGrandTotalVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalCreditBilledVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalCreditBilledVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalCreditBilledVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalCreditBilledVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailCreditSettledVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailCreditSettledVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailCreditSettledVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailCreditSettledVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailCreditBalanceVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailCreditBalanceVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailCreditBalanceVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailCreditBalanceVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailCreditCompanyVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailCreditCompanyVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailCreditCompanyVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailCreditCompanyVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailFinalBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailFinalBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailFinalBillNoVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailFinalBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalBillValueVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalBillValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalBillValueVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalBillValueVisible', error); },
    });
    this.userSettingsControllerApi.getInwardBhtPaymentDetailTotalBalanceVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardBhtPaymentDetailTotalBalanceVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardBhtPaymentDetailTotalBalanceVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.inwardBhtPaymentDetailTotalBalanceVisible', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalDepositCash().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalDepositCash = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalDepositCash', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalDepositCard().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalDepositCard = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalDepositCard', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalDepositOther().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalDepositOther = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalDepositOther', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalDeposits().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalDeposits = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalDeposits', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPaymentCash().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPaymentCash = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPaymentCash', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPaymentCard().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPaymentCard = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPaymentCard', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPaymentCredit().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPaymentCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPaymentCredit', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPaymentOther().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPaymentOther = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPaymentOther', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPayments().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPayments', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPostFinalCash().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPostFinalCash = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPostFinalCash', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPostFinalCard().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPostFinalCard = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPostFinalCard', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPostFinalCredit().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPostFinalCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPostFinalCredit', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPostFinalOther().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPostFinalOther = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPostFinalOther', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalPostFinalPayments().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalPostFinalPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalPostFinalPayments', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalAllMoneyIn().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalAllMoneyIn = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalAllMoneyIn', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalCreditBilled().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalCreditBilled = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalCreditBilled', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalCreditSettlement().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalCreditSettlement = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalCreditSettlement', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalCreditBalance().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalCreditBalance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalCreditBalance', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalFinalBills().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalFinalBills = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalFinalBills', error); },
    });
    this.bhtPaymentSummaryReportControllerApi.getGrandTotalBalance().subscribe({
      next: (value) => { this.bhtPaymentSummaryReportController.grandTotalBalance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bhtPaymentSummaryReportController.grandTotalBalance', error); },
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
    // TODO(call): form_in_place_not_proven:other_bean_written: bhtPaymentSummaryReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
