import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { ReportViewType } from '../api/models';

@Component({
  selector: 'app-pharmacy-income-report',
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
      <label for="fromDate" class="mx-3">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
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
      <label for="admissionType" class="mx-3">Admission Type</label>
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: autoWidth, class -->
      <label for="paymentScheme" class="mx-3">Discount Scheme</label>
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
      <label for="reportViewType" class="mx-3">Report View</label>
      <select id="reportViewType" formControlName="reportViewType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of pharmacyIncomeReportViewTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportViewType not reproduced: class, filterMatchMode -->
      <button type="button" class="ui-button-success m-1" (click)="processPharmacyIncomeReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportPharmacyIncomeReportByBillToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportPatientVisible" type="checkbox" formControlName="pharmacyIncomeReportPatientVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportDateVisible" type="checkbox" formControlName="pharmacyIncomeReportDateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportNetTotalVisible" type="checkbox" formControlName="pharmacyIncomeReportNetTotalVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportCashVisible" type="checkbox" formControlName="pharmacyIncomeReportCashVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportCardVisible" type="checkbox" formControlName="pharmacyIncomeReportCardVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportChequeVisible" type="checkbox" formControlName="pharmacyIncomeReportChequeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportSlipVisible" type="checkbox" formControlName="pharmacyIncomeReportSlipVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportStaffWelfareVisible" type="checkbox" formControlName="pharmacyIncomeReportStaffWelfareVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportEWalletVisible" type="checkbox" formControlName="pharmacyIncomeReportEWalletVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportVoucherVisible" type="checkbox" formControlName="pharmacyIncomeReportVoucherVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportIouVisible" type="checkbox" formControlName="pharmacyIncomeReportIouVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportPatientDepositVisible" type="checkbox" formControlName="pharmacyIncomeReportPatientDepositVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportInpatientCreditVisible" type="checkbox" formControlName="pharmacyIncomeReportInpatientCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportOutpatientCreditVisible" type="checkbox" formControlName="pharmacyIncomeReportOutpatientCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportStaffCreditVisible" type="checkbox" formControlName="pharmacyIncomeReportStaffCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportAgentCreditVisible" type="checkbox" formControlName="pharmacyIncomeReportAgentCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportTotalVisible" type="checkbox" formControlName="pharmacyIncomeReportTotalVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportDiscountVisible" type="checkbox" formControlName="pharmacyIncomeReportDiscountVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportServiceChargeVisible" type="checkbox" formControlName="pharmacyIncomeReportServiceChargeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyIncomeReportActualTotalVisible" type="checkbox" formControlName="pharmacyIncomeReportActualTotalVisible" />
      <button type="button" (click)="exportPharmacyIncomeReportByBillTypeToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <button type="button" (click)="exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <button type="button" (click)="exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportPatientVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportDateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportNetTotalVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportChequeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportSlipVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportStaffWelfareVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportEWalletVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportVoucherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportIouVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportPatientDepositVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportInpatientCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportOutpatientCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportStaffCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportAgentCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportTotalVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportDiscountVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportServiceChargeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyIncomeReportActualTotalVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyIncomeReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly pharmacyIncomeReportViewTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportViewType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    pharmacyIncomeReportPatientVisible: [false],
    pharmacyIncomeReportDateVisible: [false],
    pharmacyIncomeReportNetTotalVisible: [false],
    pharmacyIncomeReportCashVisible: [false],
    pharmacyIncomeReportCardVisible: [false],
    pharmacyIncomeReportChequeVisible: [false],
    pharmacyIncomeReportSlipVisible: [false],
    pharmacyIncomeReportStaffWelfareVisible: [false],
    pharmacyIncomeReportEWalletVisible: [false],
    pharmacyIncomeReportVoucherVisible: [false],
    pharmacyIncomeReportIouVisible: [false],
    pharmacyIncomeReportPatientDepositVisible: [false],
    pharmacyIncomeReportInpatientCreditVisible: [false],
    pharmacyIncomeReportOutpatientCreditVisible: [false],
    pharmacyIncomeReportStaffCreditVisible: [false],
    pharmacyIncomeReportAgentCreditVisible: [false],
    pharmacyIncomeReportTotalVisible: [false],
    pharmacyIncomeReportDiscountVisible: [false],
    pharmacyIncomeReportServiceChargeVisible: [false],
    pharmacyIncomeReportActualTotalVisible: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { pharmacyIncomeReportViewTypes: Record<string, string>[] } = { pharmacyIncomeReportViewTypes: [] };

  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacySummaryReportController: { fromDate: string | null; toDate: string | null; reportViewType: ReportViewType | null } = { fromDate: null, toDate: null, reportViewType: null };

  protected userSettingsController: { pharmacyIncomeReportPatientVisible: boolean | null; pharmacyIncomeReportDateVisible: boolean | null; pharmacyIncomeReportNetTotalVisible: boolean | null; pharmacyIncomeReportCashVisible: boolean | null; pharmacyIncomeReportCardVisible: boolean | null; pharmacyIncomeReportChequeVisible: boolean | null; pharmacyIncomeReportSlipVisible: boolean | null; pharmacyIncomeReportStaffWelfareVisible: boolean | null; pharmacyIncomeReportEWalletVisible: boolean | null; pharmacyIncomeReportVoucherVisible: boolean | null; pharmacyIncomeReportIouVisible: boolean | null; pharmacyIncomeReportPatientDepositVisible: boolean | null; pharmacyIncomeReportInpatientCreditVisible: boolean | null; pharmacyIncomeReportOutpatientCreditVisible: boolean | null; pharmacyIncomeReportStaffCreditVisible: boolean | null; pharmacyIncomeReportAgentCreditVisible: boolean | null; pharmacyIncomeReportTotalVisible: boolean | null; pharmacyIncomeReportDiscountVisible: boolean | null; pharmacyIncomeReportServiceChargeVisible: boolean | null; pharmacyIncomeReportActualTotalVisible: boolean | null } = { pharmacyIncomeReportPatientVisible: null, pharmacyIncomeReportDateVisible: null, pharmacyIncomeReportNetTotalVisible: null, pharmacyIncomeReportCashVisible: null, pharmacyIncomeReportCardVisible: null, pharmacyIncomeReportChequeVisible: null, pharmacyIncomeReportSlipVisible: null, pharmacyIncomeReportStaffWelfareVisible: null, pharmacyIncomeReportEWalletVisible: null, pharmacyIncomeReportVoucherVisible: null, pharmacyIncomeReportIouVisible: null, pharmacyIncomeReportPatientDepositVisible: null, pharmacyIncomeReportInpatientCreditVisible: null, pharmacyIncomeReportOutpatientCreditVisible: null, pharmacyIncomeReportStaffCreditVisible: null, pharmacyIncomeReportAgentCreditVisible: null, pharmacyIncomeReportTotalVisible: null, pharmacyIncomeReportDiscountVisible: null, pharmacyIncomeReportServiceChargeVisible: null, pharmacyIncomeReportActualTotalVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_income_report_print_view?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/summary_reports/pharmacy_income_report.xhtml@13358)
  // TODO(nav): outcome "pharmacy_income_report_print_bill_type_view?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/summary_reports/pharmacy_income_report.xhtml@50368)
  // TODO(nav): outcome "pharmacy_income_report_print_discount_admission_view?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/summary_reports/pharmacy_income_report.xhtml@71407)
  // TODO(nav): outcome "pharmacy_income_report_print_bill_type_discount_admission_view?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/summary_reports/pharmacy_income_report.xhtml@92255)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/summary_reports/pharmacy_income_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySummaryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.fromDate', error); },
    });
    this.pharmacySummaryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.pharmacySummaryReportControllerApi.getReportViewType().subscribe({
      next: (value) => { this.pharmacySummaryReportController.reportViewType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.reportViewType', error); },
    });
    this.enumControllerApi.getPharmacyIncomeReportViewTypes().subscribe({
      next: (value) => { this.enumController.pharmacyIncomeReportViewTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyIncomeReportViewTypes', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportPatientVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportPatientVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportPatientVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportPatientVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportDateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportDateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportDateVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportDateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportNetTotalVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportNetTotalVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportNetTotalVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportNetTotalVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportCashVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportCashVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportCashVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportCardVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportCardVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportCardVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportChequeVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportChequeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportChequeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportChequeVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportSlipVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportSlipVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportSlipVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportSlipVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportStaffWelfareVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportStaffWelfareVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportStaffWelfareVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportStaffWelfareVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportEWalletVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportEWalletVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportEWalletVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportEWalletVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportVoucherVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportVoucherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportVoucherVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportVoucherVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportIouVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportIouVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportIouVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportIouVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportPatientDepositVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportPatientDepositVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportPatientDepositVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportPatientDepositVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportInpatientCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportInpatientCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportInpatientCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportInpatientCreditVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportOutpatientCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportOutpatientCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportOutpatientCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportOutpatientCreditVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportStaffCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportStaffCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportStaffCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportStaffCreditVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportAgentCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportAgentCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportAgentCreditVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportAgentCreditVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportTotalVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportTotalVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportTotalVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportTotalVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportDiscountVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportDiscountVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportDiscountVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportDiscountVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportServiceChargeVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportServiceChargeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportServiceChargeVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportServiceChargeVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyIncomeReportActualTotalVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyIncomeReportActualTotalVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyIncomeReportActualTotalVisible */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyIncomeReportActualTotalVisible', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
    this.enumControllerApi.getPharmacyIncomeReportViewTypes().subscribe({
      next: (value) => { this.pharmacyIncomeReportViewTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pharmacyIncomeReportViewTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportViewType', this.pharmacyIncomeReportViewTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processPharmacyIncomeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacySummaryReportController.processPharmacyIncomeReport
    // business logic not yet extracted for processPharmacyIncomeReport — see eir::uir's module docs
    console.warn("processPharmacyIncomeReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPharmacyIncomeReportByBillToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacySummaryReportController.exportPharmacyIncomeReportByBillToPdf
    // business logic not yet extracted for exportPharmacyIncomeReportByBillToPdf — see eir::uir's module docs
    console.warn("exportPharmacyIncomeReportByBillToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPharmacyIncomeReportByBillTypeToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacySummaryReportController.exportPharmacyIncomeReportByBillTypeToPdf
    // business logic not yet extracted for exportPharmacyIncomeReportByBillTypeToPdf — see eir::uir's module docs
    console.warn("exportPharmacyIncomeReportByBillTypeToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacySummaryReportController.exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf
    // business logic not yet extracted for exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf — see eir::uir's module docs
    console.warn("exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
