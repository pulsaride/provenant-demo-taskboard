import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-admission-discharge-report',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to dischargeFromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to dischargeToDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to invoiceApprovedFromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to invoiceApprovedToDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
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
      <!-- TODO(widget): p:selectOneMenu bound to dischargeCondition not emitted: converter_custom (converter) -->
      <!-- TODO(widget): p:autoComplete bound to consultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sponsor" formControlName="sponsor">
        <option [ngValue]="null">All Sponsors</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sponsor not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientCategory" formControlName="patientCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientCategory not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionDischargeStatus" formControlName="admissionDischargeStatus">
        <option value="">All Admission Statuses</option>
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
        <option value="CANCELLED">Cancelled</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionDischargeStatus not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsForIpReportsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter -->
      <button type="button" (click)="processAdmissionDischargeReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="navigateToAdmissionDischargeReportPrint()" [disabled]="submitting()">Print All</button>
      <button type="button" (click)="downloadAdmissionDischargeExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="downloadAdmissionDischargePdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): ui:repeat bound to inwardReportController.admissionDischargeCriteria not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController.admissionDischargesList not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AdmissionDischargeReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForIpReportsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sponsor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientCategory: [''],
    admissionDischargeStatus: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsForIpReports: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsForIpReports: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; dischargeFromDate: string | null; dischargeToDate: string | null; invoiceApprovedFromDate: string | null; invoiceApprovedToDate: string | null; patientCategory: string | null; admissionDischargeStatus: string | null; paymentMethod: PaymentMethod | null } = { fromDate: null, toDate: null, dischargeFromDate: null, dischargeToDate: null, invoiceApprovedFromDate: null, invoiceApprovedToDate: null, patientCategory: null, admissionDischargeStatus: null, paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromDate */ },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toDate */ },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getDischargeFromDate().subscribe({
      next: (value) => { this.inwardReportController.dischargeFromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.dischargeFromDate */ },
      error: (error: unknown) => { console.error('inwardReportController.dischargeFromDate', error); },
    });
    this.inwardReportControllerApi.getDischargeToDate().subscribe({
      next: (value) => { this.inwardReportController.dischargeToDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.dischargeToDate */ },
      error: (error: unknown) => { console.error('inwardReportController.dischargeToDate', error); },
    });
    this.inwardReportControllerApi.getInvoiceApprovedFromDate().subscribe({
      next: (value) => { this.inwardReportController.invoiceApprovedFromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.invoiceApprovedFromDate */ },
      error: (error: unknown) => { console.error('inwardReportController.invoiceApprovedFromDate', error); },
    });
    this.inwardReportControllerApi.getInvoiceApprovedToDate().subscribe({
      next: (value) => { this.inwardReportController.invoiceApprovedToDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.invoiceApprovedToDate */ },
      error: (error: unknown) => { console.error('inwardReportController.invoiceApprovedToDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardReportControllerApi.getPatientCategory().subscribe({
      next: (value) => { this.inwardReportController.patientCategory = value; if (value != null) { this.form.patchValue({ patientCategory: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.patientCategory', error); },
    });
    this.inwardReportControllerApi.getAdmissionDischargeStatus().subscribe({
      next: (value) => { this.inwardReportController.admissionDischargeStatus = value; if (value != null) { this.form.patchValue({ admissionDischargeStatus: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.admissionDischargeStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.inwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIpReports().subscribe({
      next: (value) => { this.enumController.paymentMethodsForIpReports = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIpReports', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIpReports().subscribe({
      next: (value) => { this.paymentMethodsForIpReportsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIpReports items', error); },
    });
  }

  protected processAdmissionDischargeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.processAdmissionDischargeReport
    // business logic not yet extracted for processAdmissionDischargeReport — see eir::uir's module docs
    console.warn("processAdmissionDischargeReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionDischargeReportPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.navigateToAdmissionDischargeReportPrint
    // business logic not yet extracted for navigateToAdmissionDischargeReportPrint — see eir::uir's module docs
    console.warn("navigateToAdmissionDischargeReportPrint: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/reports/inpatientReports/admission_discharge_report.xhtml)
    // TODO(nav): outcome "/reports/inpatientReports/admission_discharge_report_print?faces-redirect=true" -> /admission-discharge-report-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/inpatientReports/admission_discharge_report.xhtml)
    this.submitting.set(false);
  }

  protected downloadAdmissionDischargeExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.downloadAdmissionDischargeExcel
    // business logic not yet extracted for downloadAdmissionDischargeExcel — see eir::uir's module docs
    console.warn("downloadAdmissionDischargeExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadAdmissionDischargePdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.downloadAdmissionDischargePdf
    // business logic not yet extracted for downloadAdmissionDischargePdf — see eir::uir's module docs
    console.warn("downloadAdmissionDischargePdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
