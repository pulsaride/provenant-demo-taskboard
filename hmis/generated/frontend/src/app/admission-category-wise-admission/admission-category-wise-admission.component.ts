import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AdmissionCategoryWiseAdmissionReportControllerApi } from '../api/admission-category-wise-admission-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView, AdmissionStatus, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-admission-category-wise-admission',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: filter -->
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
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to consultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sponsor" formControlName="sponsor">
        <option [ngValue]="null">All Sponsors</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sponsor not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsForIpReportsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionStatus" formControlName="admissionStatus">
        <option [ngValue]="null">All Admission Statuses</option>
        @for (item of admissionStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionStatus not reproduced: filter -->
      <button type="button" (click)="processAdmissionCategoryWiseAdmissionReportNew()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="navigateToPrintView()" [disabled]="submitting()">To Print </button>
      <!-- TODO(widget): p:fileDownload bound to admissionCategoryWiseAdmissionExcel not emitted: widget_not_proven -->
      <button type="button" (click)="downloadAdmissionCategoryWiseAdmissionPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <table>
        <thead>
          <tr>
            <th style="width: 4em">No</th>
            <th>BHT</th>
            <th>Patient Name</th>
            <th>Admission Category</th>
            <th>Advance</th>
            <th>Professional Fees</th>
            <th>Hospital Amount</th>
            <th>Sponsor Amount</th>
            <th>Patient Amount</th>
            <th>Discount</th>
            <th>Invoice Amount</th>
            <th>Bill Balance</th>
            <th>Patient Balance</th>
          </tr>
        </thead>
        <tbody>
          @for (row of pageOf(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  {{ tablePage1() * tableSize1() + $index + 1 }}
              </td>
              <td>
                  {{ row.bhtNo }}
              </td>
              <td>
                  {{ row.patientName }}
              </td>
              <td>
                  {{ row.categoryName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()))"></button>
        @for (n of pageNumbers(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()) - 1, pageCount(admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </nav>
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AdmissionCategoryWiseAdmissionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForIpReportsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sponsor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionCategoryWiseAdmissionReportController: { fromDate: string | null; toDate: string | null; dischargeFromDate: string | null; dischargeToDate: string | null; invoiceApprovedFromDate: string | null; invoiceApprovedToDate: string | null; paymentMethod: PaymentMethod | null; admissionStatus: AdmissionStatus | null; admissionCategoryWiseAdmissionList: AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView[] } = { fromDate: null, toDate: null, dischargeFromDate: null, dischargeToDate: null, invoiceApprovedFromDate: null, invoiceApprovedToDate: null, paymentMethod: null, admissionStatus: null, admissionCategoryWiseAdmissionList: [] };

  protected enumController: { paymentMethodsForIpReports: Record<string, string>[]; admissionStatuses: Record<string, string>[] } = { paymentMethodsForIpReports: [], admissionStatuses: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(50);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly admissionCategoryWiseAdmissionReportControllerApi: AdmissionCategoryWiseAdmissionReportControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.admissionCategoryWiseAdmissionReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.fromDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.fromDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getToDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.toDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.toDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.toDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getDischargeFromDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.dischargeFromDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.dischargeFromDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.dischargeFromDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getDischargeToDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.dischargeToDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.dischargeToDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.dischargeToDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getInvoiceApprovedFromDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.invoiceApprovedFromDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.invoiceApprovedFromDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.invoiceApprovedFromDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getInvoiceApprovedToDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.invoiceApprovedToDate = value; /* TODO(read): scalar_control_not_proven: admissionCategoryWiseAdmissionReportController.invoiceApprovedToDate */ },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.invoiceApprovedToDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIpReports().subscribe({
      next: (value) => { this.enumController.paymentMethodsForIpReports = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIpReports', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.admissionStatus = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getAdmissionCategoryWiseAdmissionList().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIpReports().subscribe({
      next: (value) => { this.paymentMethodsForIpReportsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIpReports items', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
  }

  protected processAdmissionCategoryWiseAdmissionReportNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: admissionCategoryWiseAdmissionReportController.processAdmissionCategoryWiseAdmissionReportNew
    // business logic not yet extracted for processAdmissionCategoryWiseAdmissionReportNew — see eir::uir's module docs
    console.warn("processAdmissionCategoryWiseAdmissionReportNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPrintView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: admissionCategoryWiseAdmissionReportController.navigateToPrintView
    // business logic not yet extracted for navigateToPrintView — see eir::uir's module docs
    console.warn("navigateToPrintView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /admission-category-wise-admission-print-view; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/reports/inpatientReports/admission_category_wise_admission.xhtml)
    this.submitting.set(false);
  }

  protected downloadAdmissionCategoryWiseAdmissionPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:dischargeFromDate:widget_type_unproven: admissionCategoryWiseAdmissionReportController.downloadAdmissionCategoryWiseAdmissionPdf
    // business logic not yet extracted for downloadAdmissionCategoryWiseAdmissionPdf — see eir::uir's module docs
    console.warn("downloadAdmissionCategoryWiseAdmissionPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
