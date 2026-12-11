import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InwardReportDashboardControllerApi } from '../api/inward-report-dashboard-controller.api';

@Component({
  selector: 'app-discount-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDiscountDashboard()" data-legacy-body>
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
      <label class="mx-3">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <label class="mx-3">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="discountDept" formControlName="discountDept">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to discountDept not reproduced: filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportDashboardController.discountBundle.rows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class DiscountDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    discountDept: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected inwardReportDashboardController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly inwardReportDashboardControllerApi: InwardReportDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportDashboardControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportDashboardController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportDashboardController.fromDate */ },
      error: (error: unknown) => { console.error('inwardReportDashboardController.fromDate', error); },
    });
    this.inwardReportDashboardControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportDashboardController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardReportDashboardController.toDate */ },
      error: (error: unknown) => { console.error('inwardReportDashboardController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateDiscountDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportDashboardController.generateDiscountDashboard
    // business logic not yet extracted for generateDiscountDashboard — see eir::uir's module docs
    console.warn("generateDiscountDashboard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
