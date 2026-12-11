import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardChargeTypeDetailControllerApi } from '../api/inward-charge-type-detail-controller.api';
import { AdmissionStatus, InwardChargeType, InwardChargeTypeDetailControllerReportRowsView } from '../api/models';

@Component({
  selector: 'app-inward-report-inward-charge-type-detail',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionStatus" formControlName="admissionStatus">
        @for (item of admissionStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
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
      <select id="selectedChargeType" formControlName="selectedChargeType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: enum_options_not_proven:item_label_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedChargeType not reproduced: filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Generate</button>
      <span>{{ displayValues.errorMessage }}</span>
      <table>
        <thead>
          <tr>
            <th>BHT No</th>
            <th>Patient Name</th>
            <th>Admitted</th>
            <th>Discharged</th>
            <th>Item / Service</th>
            <th>From</th>
            <th>To</th>
            <th>Gross</th>
            <th>Discount</th>
            <th>Net</th>
          </tr>
        </thead>
        <tbody>
          @for (row of pageOf(inwardChargeTypeDetailController.reportRows, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  {{ row.bhtNo }}
              </td>
              <td>
                  {{ row.patientName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ row.itemName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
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
          @if ((inwardChargeTypeDetailController.reportRows ?? []).length === 0) {
            <tr>
              <td colspan="10">No records found</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.totalGross }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalDiscount }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalNet }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <nav class="paginator">
        <span class="report">- of {{ (inwardChargeTypeDetailController.reportRows ?? []).length }} records</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(inwardChargeTypeDetailController.reportRows, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(inwardChargeTypeDetailController.reportRows, tableSize1()))"></button>
        @for (n of pageNumbers(inwardChargeTypeDetailController.reportRows, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(inwardChargeTypeDetailController.reportRows, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(inwardChargeTypeDetailController.reportRows, tableSize1()) - 1, pageCount(inwardChargeTypeDetailController.reportRows, tableSize1()))"></button>
      </nav>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardReportInwardChargeTypeDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { errorMessage: string; totalGross: number; totalDiscount: number; totalNet: number } = { errorMessage: '', totalGross: 0, totalDiscount: 0, totalNet: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dateBasis: [''],
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { admissionStatuses: Record<string, string>[] } = { admissionStatuses: [] };

  protected inwardChargeTypeDetailController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; admissionStatus: AdmissionStatus | null; selectedChargeType: InwardChargeType | null; allChargeTypes: InwardChargeType[]; errorMessage: string | null; totalGross: number | null; totalDiscount: number | null; totalNet: number | null; reportRows: InwardChargeTypeDetailControllerReportRowsView[] } = { fromDate: null, toDate: null, dateBasis: null, admissionStatus: null, selectedChargeType: null, allChargeTypes: [], errorMessage: null, totalGross: null, totalDiscount: null, totalNet: null, reportRows: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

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
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardChargeTypeDetailControllerApi: InwardChargeTypeDetailControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardChargeTypeDetailControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.fromDate', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.toDate', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.dateBasis', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.admissionStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getSelectedChargeType().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.selectedChargeType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.selectedChargeType', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getAllChargeTypes().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.allChargeTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.allChargeTypes', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getErrorMessage().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.errorMessage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.errorMessage', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getTotalGross().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.totalGross = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.totalGross', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.totalDiscount = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.totalDiscount', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getTotalNet().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.totalNet = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.totalNet', error); },
    });
    this.inwardChargeTypeDetailControllerApi.getReportRows().subscribe({
      next: (value) => { this.inwardChargeTypeDetailController.reportRows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardChargeTypeDetailController.reportRows', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('admissionStatus', this.admissionStatusesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected generateReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardChargeTypeDetailController.generateReport
    // business logic not yet extracted for generateReport — see eir::uir's module docs
    console.warn("generateReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
