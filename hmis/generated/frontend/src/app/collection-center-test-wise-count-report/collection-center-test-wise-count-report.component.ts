import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-collection-center-test-wise-count-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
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
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="processCollectingCentreTestWiseCountReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds()" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.testWiseCounts not emitted: table_attributes_unsupported (column:class, column:sortBy) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CollectionCenterTestWiseCountReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ name: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; name: string } = { fromDate: '', toDate: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected reportController: { fromDate: string | null; toDate: string | null; totalCount: number | null; totalHosFee: number | null; totalCCFee: number | null; totalProFee: number | null; totalNetTotal: number | null } = { fromDate: null, toDate: null, totalCount: null, totalHosFee: null, totalCCFee: null, totalProFee: null, totalNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.reportControllerApi.getTotalCount().subscribe({
      next: (value) => { this.reportController.totalCount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.totalCount', error); },
    });
    this.reportControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.reportController.totalHosFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.totalHosFee', error); },
    });
    this.reportControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.reportController.totalCCFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.totalCCFee', error); },
    });
    this.reportControllerApi.getTotalProFee().subscribe({
      next: (value) => { this.reportController.totalProFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.totalProFee', error); },
    });
    this.reportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.reportController.totalNetTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.totalNetTotal', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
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

  protected processCollectingCentreTestWiseCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processCollectingCentreTestWiseCountReport
    // business logic not yet extracted for processCollectingCentreTestWiseCountReport — see eir::uir's module docs
    console.warn("processCollectingCentreTestWiseCountReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds
    // business logic not yet extracted for processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds — see eir::uir's module docs
    console.warn("processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
