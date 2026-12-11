import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-discount',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDiscountReport()" data-legacy-body>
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
      <select id="selectedDateType" formControlName="selectedDateType">
        <option value="invoice">Invoice Date</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="summary">Summary</option>
        <option value="detail">Detail</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class, filter -->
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
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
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
      <!-- TODO(widget): p:selectOneMenu bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="discount" type="text" formControlName="discount" class="w-100" placeholder="Enter Discount Amount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">All</option>
        @for (item of allPaymentSchemesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(widget): p:selectOneMenu bound to admissionType not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="remarks" type="text" formControlName="remarks" class="w-100" placeholder="Enter Remarks" />
      <!-- TODO(widget): p:selectBooleanButton bound to withProfessionalFee not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=admissionTypeDropdown) bound to visitType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=dateTypeRadio) bound to visitType: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DiscountComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly allPaymentSchemesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedDateType: [''],
    reportType: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discount: [0],
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
    remarks: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected paymentSchemeController: { allPaymentSchemes: Record<string, string>[] } = { allPaymentSchemes: [] };

  protected reportsController: { selectedDateType: string | null; fromDate: string | null; toDate: string | null; reportType: string | null; discount: number | null; visitType: string | null; remarks: string | null; withProfessionalFee: boolean | null } = { selectedDateType: null, fromDate: null, toDate: null, reportType: null, discount: null, visitType: null, remarks: null, withProfessionalFee: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getSelectedDateType().subscribe({
      next: (value) => { this.reportsController.selectedDateType = value; if (value != null) { this.form.patchValue({ selectedDateType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.selectedDateType', error); },
    });
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportsController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value; /* TODO(read): scalar_control_not_proven: reportsController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
    this.reportsControllerApi.getReportType().subscribe({
      next: (value) => { this.reportsController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.reportType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.reportsControllerApi.getDiscount().subscribe({
      next: (value) => { this.reportsController.discount = value; /* TODO(read): scalar_control_not_proven: reportsController.discount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.discount', error); },
    });
    this.paymentSchemeControllerApi.getAllPaymentSchemes().subscribe({
      next: (value) => { this.paymentSchemeController.allPaymentSchemes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.allPaymentSchemes', error); },
    });
    this.reportsControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportsController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.visitType', error); },
    });
    this.reportsControllerApi.getRemarks().subscribe({
      next: (value) => { this.reportsController.remarks = value; if (value != null) { this.form.patchValue({ remarks: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.remarks', error); },
    });
    this.reportsControllerApi.getWithProfessionalFee().subscribe({
      next: (value) => { this.reportsController.withProfessionalFee = value; /* TODO(read): scalar_control_not_proven: reportsController.withProfessionalFee */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportsController.withProfessionalFee', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
    this.paymentSchemeControllerApi.getAllPaymentSchemes().subscribe({
      next: (value) => { this.allPaymentSchemesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.allPaymentSchemes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('department', this.departmentsOfInstitutionAndSiteOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected generateDiscountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.generateDiscountReport
    // business logic not yet extracted for generateDiscountReport — see eir::uir's module docs
    console.warn("generateDiscountReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
