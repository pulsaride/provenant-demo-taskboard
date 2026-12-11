import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InwardReportDashboardControllerApi } from '../api/inward-report-dashboard-controller.api';
import { InwardReportDashboardControllerOpdRevenueDashboardDtosView } from '../api/models';

@Component({
  selector: 'app-opd-revenue-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateOpdIncomeReportDto()" data-legacy-body>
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
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <table>
        <thead>
          <tr>
            <th>Label</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          @for (row of inwardReportDashboardController.opdRevenueDashboardDtos; track $index) {
            <tr>
              <td>
                  {{ row.serviceCategoryName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
          @if ((inwardReportDashboardController.opdRevenueDashboardDtos ?? []).length === 0) {
            <tr>
              <td colspan="2">No data available</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td>
<!-- TODO(widget): p:dataTable facet column[0]:footer not emitted: table_facet_not_carried (content_unproven) -->
            </td>
            <td>
              <span>{{ displayValues.totalRevenue }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdRevenueDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalRevenue: number } = { totalRevenue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected inwardReportDashboardController: { fromDate: string | null; toDate: string | null; totalRevenue: number | null; opdRevenueDashboardDtos: InwardReportDashboardControllerOpdRevenueDashboardDtosView[] } = { fromDate: null, toDate: null, totalRevenue: null, opdRevenueDashboardDtos: [] };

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
    this.inwardReportDashboardControllerApi.getTotalRevenue().subscribe({
      next: (value) => { this.inwardReportDashboardController.totalRevenue = value;  },
      error: (error: unknown) => { console.error('inwardReportDashboardController.totalRevenue', error); },
    });
    this.inwardReportDashboardControllerApi.getOpdRevenueDashboardDtos().subscribe({
      next: (value) => { this.inwardReportDashboardController.opdRevenueDashboardDtos = value;  },
      error: (error: unknown) => { console.error('inwardReportDashboardController.opdRevenueDashboardDtos', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateOpdIncomeReportDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportDashboardController.generateOpdIncomeReportDto
    // business logic not yet extracted for generateOpdIncomeReportDto — see eir::uir's module docs
    console.warn("generateOpdIncomeReportDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
