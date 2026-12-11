import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { QuickBookReportControllerApi } from '../api/quick-book-report-controller.api';
import { QuickBookReportControllerQuickBookFormatsView } from '../api/models';

@Component({
  selector: 'app-report-qb-day-income-with-out-professional',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createQBFormat()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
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
      <select id="report" formControlName="report" (change)="ajax_report_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="1">Daily Return</option>
        <option value="9">Pharmacy GRN and Purchase Bills</option>
        <option value="3">Store GRN and Purchase Bills</option>
        <option value="4">Inward Income</option>
        <option value="5">OPD Credit</option>
        <option value="6">Pharmacy Credit</option>
        <option value="7">Cafe R GRN and Purchase Bills</option>
        <option value="8">Daily Return by Date</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to report not reproduced: class -->
      <!-- TODO(widget): p:selectBooleanButton bound to withProfessionalFee not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string">
        <option value="0">Normal Admission</option>
        <option value="1">Green Sheet</option>
        <option value="2">Dialysis</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool1" type="checkbox" formControlName="bool1" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool2" type="checkbox" formControlName="bool2" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool3" type="checkbox" formControlName="bool3" />
      <button type="submit" class="noPrintButton m-1 ui-button-primary" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to quickBookReportController.quickBookFormats not emitted: table_attributes_unsupported (column:rendered, columnGroup, editable) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ReportQbDayIncomeWithOutProfessionalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    report: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    string: [''],
    bool1: [false],
    bool2: [false],
    bool3: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected quickBookReportController: { fromDate: string | null; toDate: string | null; report: string | null; withProfessionalFee: boolean | null; quickBookFormats: QuickBookReportControllerQuickBookFormatsView[] } = { fromDate: null, toDate: null, report: null, withProfessionalFee: null, quickBookFormats: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly quickBookReportControllerApi: QuickBookReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.quickBookReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.quickBookReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.fromDate', error); },
    });
    this.quickBookReportControllerApi.getToDate().subscribe({
      next: (value) => { this.quickBookReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.quickBookReportControllerApi.getReport().subscribe({
      next: (value) => { this.quickBookReportController.report = value; if (value != null) { this.form.patchValue({ report: value }); } },
      error: (error: unknown) => { console.error('quickBookReportController.report', error); },
    });
    this.quickBookReportControllerApi.getWithProfessionalFee().subscribe({
      next: (value) => { this.quickBookReportController.withProfessionalFee = value; /* TODO(read): scalar_control_not_proven: quickBookReportController.withProfessionalFee */ },
      error: (error: unknown) => { console.error('quickBookReportController.withProfessionalFee', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.quickBookReportControllerApi.getQuickBookFormats().subscribe({
      next: (value) => { this.quickBookReportController.quickBookFormats = value;  },
      error: (error: unknown) => { console.error('quickBookReportController.quickBookFormats', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected createQBFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: quickBookReportController.createQBFormat
    // business logic not yet extracted for createQBFormat — see eir::uir's module docs
    console.warn("createQBFormat: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_report_change(): void {
    if (this.form.controls['report'].invalid) {
      this.form.controls['report'].markAsTouched();
      return;
    }
    this.quickBookReportControllerApi.listnerReportNameChange().subscribe({
      next: () => {
        this.reload_tbl();
        this.reload_pan();
      },
      error: (error: unknown) => {
        console.error('listnerReportNameChange', error);
      },
    });
  }

  private reload_pan(): void {
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
  }

  private reload_tbl(): void {
    this.quickBookReportControllerApi.getQuickBookFormats().subscribe({
      next: (value) => { this.quickBookReportController.quickBookFormats = value;  },
      error: (error: unknown) => { console.error('quickBookReportController.quickBookFormats', error); },
    });
  }
}
