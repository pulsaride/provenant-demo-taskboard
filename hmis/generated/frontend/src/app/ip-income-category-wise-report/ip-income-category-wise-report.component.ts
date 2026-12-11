import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';

@Component({
  selector: 'app-ip-income-category-wise-report',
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
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to admissionTypes not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to roomCategories not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="Any">Any</option>
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentType" formControlName="paymentType">
        <option value="Any">Any</option>
        <option value="Credit">Credit</option>
        <option value="NonCredit">Non Credit</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentType not reproduced: class -->
      <!-- TODO(widget): p:selectBooleanButton bound to withProfessionalFee not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="detail">Detail</option>
        <option value="summary">Summary</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class, filter -->
      <button type="button" (click)="createIpIncomeCategoryWiseReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadIpIncomeCategoryWiseExcel()" [disabled]="submitting()">Download</button>
      <button type="button" (click)="downloadIpIncomeCategoryWisePdf()" [disabled]="submitting()">PDF </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:headerText) -->
      <span>{{ displayValues.ipIncomeCashTotal }}</span>
      <span>{{ displayValues.ipIncomeCreditTotal }}</span>
      <span>{{ displayValues.ipIncomeNoPaymentMethodTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.ipIncomeBillDiscounts not emitted: repeat_source_unproven -->
      <span>{{ displayValues.ipIncomeTotalPatientPay }}</span>
      <span>{{ displayValues.ipIncomeTotalSponsorPay }}</span>
      <!-- TODO(widget): output bound to inwardReportController.bundle.total not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:headerText) -->
      <span>{{ displayValues.ipIncomeCashTotal }}</span>
      <span>{{ displayValues.ipIncomeCreditTotal }}</span>
      <span>{{ displayValues.ipIncomeNoPaymentMethodTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.ipIncomeBillDiscounts not emitted: repeat_source_unproven -->
      <span>{{ displayValues.ipIncomeTotalPatientPay }}</span>
      <span>{{ displayValues.ipIncomeTotalSponsorPay }}</span>
      <!-- TODO(widget): output bound to inwardReportController.bundle.total not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=phmIns update=sto phmSite) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=sto) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class IpIncomeCategoryWiseReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; ipIncomeCashTotal: number; ipIncomeCreditTotal: number; ipIncomeNoPaymentMethodTotal: number; ipIncomeTotalPatientPay: number; ipIncomeTotalSponsorPay: number } = { fromDate: '', toDate: '', ipIncomeCashTotal: 0, ipIncomeCreditTotal: 0, ipIncomeNoPaymentMethodTotal: 0, ipIncomeTotalPatientPay: 0, ipIncomeTotalSponsorPay: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
    paymentType: [''],
    reportType: [''],
  });


  protected inwardReportController: { fromDate: string | null; toDate: string | null; visitType: string | null; paymentType: string | null; withProfessionalFee: boolean | null; reportType: string | null; ipIncomeTotalSponsorPay: number | null; ipIncomeTotalPatientPay: number | null; ipIncomeCashTotal: number | null; ipIncomeCreditTotal: number | null; ipIncomeNoPaymentMethodTotal: number | null; ipIncomeTotalBillDiscount: number | null } = { fromDate: null, toDate: null, visitType: null, paymentType: null, withProfessionalFee: null, reportType: null, ipIncomeTotalSponsorPay: null, ipIncomeTotalPatientPay: null, ipIncomeCashTotal: null, ipIncomeCreditTotal: null, ipIncomeNoPaymentMethodTotal: null, ipIncomeTotalBillDiscount: null };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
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
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.inwardReportControllerApi.getVisitType().subscribe({
      next: (value) => { this.inwardReportController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.visitType', error); },
    });
    this.inwardReportControllerApi.getPaymentType().subscribe({
      next: (value) => { this.inwardReportController.paymentType = value; if (value != null) { this.form.patchValue({ paymentType: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.paymentType', error); },
    });
    this.inwardReportControllerApi.getWithProfessionalFee().subscribe({
      next: (value) => { this.inwardReportController.withProfessionalFee = value; /* TODO(read): scalar_control_not_proven: inwardReportController.withProfessionalFee */ },
      error: (error: unknown) => { console.error('inwardReportController.withProfessionalFee', error); },
    });
    this.inwardReportControllerApi.getReportType().subscribe({
      next: (value) => { this.inwardReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.reportType', error); },
    });
    this.inwardReportControllerApi.getIpIncomeTotalSponsorPay().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeTotalSponsorPay = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeTotalSponsorPay', error); },
    });
    this.inwardReportControllerApi.getIpIncomeTotalPatientPay().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeTotalPatientPay = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeTotalPatientPay', error); },
    });
    this.inwardReportControllerApi.getIpIncomeCashTotal().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeCashTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeCashTotal', error); },
    });
    this.inwardReportControllerApi.getIpIncomeCreditTotal().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeCreditTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeCreditTotal', error); },
    });
    this.inwardReportControllerApi.getIpIncomeNoPaymentMethodTotal().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeNoPaymentMethodTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeNoPaymentMethodTotal', error); },
    });
    this.inwardReportControllerApi.getIpIncomeTotalBillDiscount().subscribe({
      next: (value) => { this.inwardReportController.ipIncomeTotalBillDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController.ipIncomeTotalBillDiscount', error); },
    });
  }

  protected createIpIncomeCategoryWiseReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportController.createIpIncomeCategoryWiseReport
    // business logic not yet extracted for createIpIncomeCategoryWiseReport — see eir::uir's module docs
    console.warn("createIpIncomeCategoryWiseReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadIpIncomeCategoryWiseExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportController.downloadIpIncomeCategoryWiseExcel
    // business logic not yet extracted for downloadIpIncomeCategoryWiseExcel — see eir::uir's module docs
    console.warn("downloadIpIncomeCategoryWiseExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadIpIncomeCategoryWisePdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportController.downloadIpIncomeCategoryWisePdf
    // business logic not yet extracted for downloadIpIncomeCategoryWisePdf — see eir::uir's module docs
    console.warn("downloadIpIncomeCategoryWisePdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
