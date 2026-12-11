import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InwardCombinedPaymentReportControllerApi } from '../api/inward-combined-payment-report-controller.api';
import { InwardCombinedPaymentReportControllerGenerateReportRequest, InwardCombinedPaymentReportControllerGroupsView } from '../api/models';

@Component({
  selector: 'app-inward-report-combined-payments',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="viewMode" formControlName="viewMode">
        <option value="SUMMARY">Summary</option>
        <option value="GROUPED_TYPE">Grouped by Bill Type</option>
        <option value="GROUPED_BHT">Grouped by BHT</option>
        <option value="DETAIL">Details</option>
      </select>
      <button type="submit" class="ui-button-warning w-100 my-2" [disabled]="submitting()">Generate Report</button>
      <span>{{ displayValues.totalCashIn }}</span>
      <span>{{ displayValues.totalCashOut }}</span>
      <span>{{ displayValues.totalCancelled }}</span>
      <span>{{ displayValues.cancelledCount }}</span>
      <span>{{ displayValues.grandTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardCombinedPaymentReportController.groups not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardCombinedPaymentReportController.displayRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class InwardReportCombinedPaymentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalCashIn: number; totalCashOut: number; totalCancelled: number; cancelledCount: number; grandTotal: number } = { totalCashIn: 0, totalCashOut: 0, totalCancelled: 0, cancelledCount: 0, grandTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    viewMode: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected inwardCombinedPaymentReportController: { fromDate: string | null; toDate: string | null; viewMode: string | null; totalCashIn: number | null; totalCashOut: number | null; totalCancelled: number | null; cancelledCount: number | null; grandTotal: number | null; groups: InwardCombinedPaymentReportControllerGroupsView[] } = { fromDate: null, toDate: null, viewMode: null, totalCashIn: null, totalCashOut: null, totalCancelled: null, cancelledCount: null, grandTotal: null, groups: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly inwardCombinedPaymentReportControllerApi: InwardCombinedPaymentReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardCombinedPaymentReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.fromDate', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getViewMode().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.viewMode = value; if (value != null) { this.form.patchValue({ viewMode: value }); } },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.viewMode', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getTotalCashIn().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.totalCashIn = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.totalCashIn', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getTotalCashOut().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.totalCashOut = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.totalCashOut', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getTotalCancelled().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.totalCancelled = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.totalCancelled', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getCancelledCount().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.cancelledCount = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.cancelledCount', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getGrandTotal().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.grandTotal = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.grandTotal', error); },
    });
    this.inwardCombinedPaymentReportControllerApi.getGroups().subscribe({
      next: (value) => { this.inwardCombinedPaymentReportController.groups = value;  },
      error: (error: unknown) => { console.error('inwardCombinedPaymentReportController.groups', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, viewMode: this.form.getRawValue().viewMode } as unknown as InwardCombinedPaymentReportControllerGenerateReportRequest;
    this.inwardCombinedPaymentReportControllerApi.generateReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('generateReport', error);
        this.submitting.set(false);
      },
    });
  }
}
