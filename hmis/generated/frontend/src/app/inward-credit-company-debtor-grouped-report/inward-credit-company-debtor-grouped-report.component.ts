import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditCompanyDebtorGroupedReportControllerApi } from '../api/credit-company-debtor-grouped-report-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-credit-company-debtor-grouped-report',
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
      <button type="button" (click)="generateReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="downloadPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): ui:repeat bound to creditCompanyDebtorGroupedReportController.groups not emitted: endpoint_not_available -->
      <span>{{ displayValues.grandBillTotal }}</span>
      <span>{{ displayValues.grandSettledByCompany }}</span>
      <span>{{ displayValues.grandSettledByPatient }}</span>
      <span>{{ displayValues.grandPaidTotal }}</span>
      <span>{{ displayValues.grandOutstandingTotal }}</span>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to admittingInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardCreditCompanyDebtorGroupedReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grandBillTotal: number; grandSettledByCompany: number; grandSettledByPatient: number; grandPaidTotal: number; grandOutstandingTotal: number } = { grandBillTotal: 0, grandSettledByCompany: 0, grandSettledByPatient: 0, grandPaidTotal: 0, grandOutstandingTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [''],
    dateBasis: [''],
    admittingInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    outstandingOnly: [false],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected creditCompanyDebtorGroupedReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; outstandingOnly: boolean | null; paymentMethod: PaymentMethod | null; grandBillTotal: number | null; grandSettledByCompany: number | null; grandSettledByPatient: number | null; grandPaidTotal: number | null; grandOutstandingTotal: number | null } = { fromDate: null, toDate: null, dateBasis: null, outstandingOnly: null, paymentMethod: null, grandBillTotal: null, grandSettledByCompany: null, grandSettledByPatient: null, grandPaidTotal: null, grandOutstandingTotal: null };

  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyDebtorGroupedReportControllerApi: CreditCompanyDebtorGroupedReportControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditCompanyDebtorGroupedReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.fromDate', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getToDate().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.toDate', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.dateBasis', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getOutstandingOnly().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.outstandingOnly = value; /* TODO(read): scalar_control_not_proven: creditCompanyDebtorGroupedReportController.outstandingOnly */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.outstandingOnly', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getGrandBillTotal().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.grandBillTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.grandBillTotal', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getGrandSettledByCompany().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.grandSettledByCompany = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.grandSettledByCompany', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getGrandSettledByPatient().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.grandSettledByPatient = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.grandSettledByPatient', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getGrandPaidTotal().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.grandPaidTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.grandPaidTotal', error); },
    });
    this.creditCompanyDebtorGroupedReportControllerApi.getGrandOutstandingTotal().subscribe({
      next: (value) => { this.creditCompanyDebtorGroupedReportController.grandOutstandingTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('creditCompanyDebtorGroupedReportController.grandOutstandingTotal', error); },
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

  protected generateReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: creditCompanyDebtorGroupedReportController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: creditCompanyDebtorGroupedReportController.downloadExcel
    // business logic not yet extracted for downloadExcel — see eir::uir's module docs
    console.warn("downloadExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: creditCompanyDebtorGroupedReportController.downloadPdf
    // business logic not yet extracted for downloadPdf — see eir::uir's module docs
    console.warn("downloadPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
