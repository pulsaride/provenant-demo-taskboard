import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-ip-unsettled-invoices',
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
      <!-- TODO(widget): p:autoComplete bound to consultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="serviceCenter" formControlName="serviceCenter">
        <option [ngValue]="null">All Service Centers</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to serviceCenter not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sponsor" formControlName="sponsor">
        <option [ngValue]="null">All Sponsors</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sponsor not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dischargeType" formControlName="dischargeType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to dischargeType not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientCategory" formControlName="patientCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientCategory not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionStatus" formControlName="admissionStatus">
        <option [ngValue]="null">All Admission Statuses</option>
        @for (item of admissionStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionStatus not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsForIpReportsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roomCategory" formControlName="roomCategory">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to roomCategory not reproduced: filter -->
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
      <button type="button" (click)="processIpUnsettledInvoicesReport()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:fileDownload bound to ipUnsettledInvoicesExcel not emitted: widget_not_proven -->
      <button type="button" (click)="downloadIpUnsettledInvoicesPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.unsettledInvoicesList not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class IpUnsettledInvoicesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForIpReportsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    serviceCenter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sponsor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dischargeType: [''],
    patientCategory: [''],
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roomCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[]; paymentMethodsForIpReports: Record<string, string>[] } = { admissionStatuses: [], paymentMethodsForIpReports: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; dischargeFromDate: string | null; dischargeToDate: string | null; invoiceApprovedFromDate: string | null; invoiceApprovedToDate: string | null; dischargeType: string | null; patientCategory: string | null; admissionStatus: AdmissionStatus | null; paymentMethod: PaymentMethod | null } = { fromDate: null, toDate: null, dischargeFromDate: null, dischargeToDate: null, invoiceApprovedFromDate: null, invoiceApprovedToDate: null, dischargeType: null, patientCategory: null, admissionStatus: null, paymentMethod: null };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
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
    this.inwardReportControllerApi.getDischargeType().subscribe({
      next: (value) => { this.inwardReportController.dischargeType = value; if (value != null) { this.form.patchValue({ dischargeType: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.dischargeType', error); },
    });
    this.inwardReportControllerApi.getPatientCategory().subscribe({
      next: (value) => { this.inwardReportController.patientCategory = value; if (value != null) { this.form.patchValue({ patientCategory: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.patientCategory', error); },
    });
    this.inwardReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.inwardReportController.admissionStatus = value;  },
      error: (error: unknown) => { console.error('inwardReportController.admissionStatus', error); },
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
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIpReports().subscribe({
      next: (value) => { this.paymentMethodsForIpReportsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIpReports items', error); },
    });
  }

  protected processIpUnsettledInvoicesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.processIpUnsettledInvoicesReport
    // business logic not yet extracted for processIpUnsettledInvoicesReport — see eir::uir's module docs
    console.warn("processIpUnsettledInvoicesReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadIpUnsettledInvoicesPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: inwardReportController.downloadIpUnsettledInvoicesPdf
    // business logic not yet extracted for downloadIpUnsettledInvoicesPdf — see eir::uir's module docs
    console.warn("downloadIpUnsettledInvoicesPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
