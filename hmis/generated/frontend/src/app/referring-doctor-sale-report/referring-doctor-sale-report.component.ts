import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReferringDoctorSaleReportControllerApi } from '../api/referring-doctor-sale-report-controller.api';
import { PaymentMethod, ReferringDoctorSaleReportControllerBillRowsView, ReferringDoctorSaleReportControllerItemRowsView, ReferringDoctorSaleReportControllerSummaryRowsView } from '../api/models';

@Component({
  selector: 'app-referring-doctor-sale-report',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_valueChange()">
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
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="onlyWithoutDoctor" type="checkbox" formControlName="onlyWithoutDoctor" />
      <label for="onlyWithoutDoctor">Only bills without a referring doctor</label>
      <button type="button" (click)="processSummary()" [disabled]="submitting()">Doctor Summary</button>
      <button type="button" (click)="processBillList()" [disabled]="submitting()">Bill List</button>
      <button type="button" (click)="processItemList()" [disabled]="submitting()">Item Summary</button>
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Sale Bills</th>
            <th>Gross</th>
            <th>Discount</th>
            <th>Net Sale</th>
            <th>Cancelled Bills</th>
            <th>Cancelled Value</th>
            <th>Return Bills</th>
            <th>Returned Value</th>
            <th>Net Value</th>
            <th>Items</th>
          </tr>
        </thead>
        <tbody>
          @for (row of pageOf(referringDoctorSaleReportController.summaryRows, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
      <!-- TODO(widget): call bound to referringDoctorSaleReportController.listBillsForDoctor not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:commandLink bound to doctorName not emitted: widget_not_proven -->
              </td>
              <td>
                  {{ row.saleCount }}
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
                  {{ row.cancelCount }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  {{ row.returnCount }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
      <!-- TODO(widget): call bound to referringDoctorSaleReportController.listItemsForDoctor not emitted: endpoint_not_available -->
              </td>
            </tr>
          }
          @if ((referringDoctorSaleReportController.summaryRows ?? []).length === 0) {
            <tr>
              <td colspan="11">No records found for the selected period and filters</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td>
<!-- TODO(widget): p:dataTable facet column[0]:footer not emitted: table_facet_not_carried (content_unproven) -->
            </td>
            <td>
              <span>{{ displayValues.totalSaleCount }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalSaleGross }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalSaleDiscount }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalSaleNet }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalCancelCount }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalCancelValue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalReturnCount }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalReturnValue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalNetValue }}</span>
            </td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(referringDoctorSaleReportController.summaryRows, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(referringDoctorSaleReportController.summaryRows, tableSize1()))"></button>
        @for (n of pageNumbers(referringDoctorSaleReportController.summaryRows, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(referringDoctorSaleReportController.summaryRows, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(referringDoctorSaleReportController.summaryRows, tableSize1()) - 1, pageCount(referringDoctorSaleReportController.summaryRows, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="20">20</option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
      </nav>
      <table>
        <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (content_unproven) -->
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Date/Time</th>
            <th>Type</th>
            <th>Bill Type</th>
            <th>Doctor</th>
            <th>Patient</th>
            <th>Payment Method</th>
            <th>Department</th>
            <th>Gross</th>
            <th>Discount</th>
            <th>Net</th>
          </tr>
        </thead>
        <tbody>
          @for (row of pageOf(referringDoctorSaleReportController.billRows, tablePage2(), tableSize2()); track $index) {
            <tr>
              <td>
                  {{ row.billNo }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ row.rowType }}
              </td>
              <td>
                  {{ row.billTypeLabel }}
              </td>
              <td>
                  {{ row.doctorName }}
              </td>
              <td>
                  {{ row.patientName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:PaymentMethod -->
              </td>
              <td>
                  {{ row.departmentName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
          @if ((referringDoctorSaleReportController.billRows ?? []).length === 0) {
            <tr>
              <td colspan="11">No records found for the selected period and filters</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td>
<!-- TODO(widget): p:dataTable facet column[0]:footer not emitted: table_facet_not_carried (content_unproven) -->
            </td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.billTotalGross }}</span>
            </td>
            <td>
              <span>{{ displayValues.billTotalDiscount }}</span>
            </td>
            <td>
              <span>{{ displayValues.billTotalNet }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage2, 0, pageCount(referringDoctorSaleReportController.billRows, tableSize2()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage2, tablePage2() - 1, pageCount(referringDoctorSaleReportController.billRows, tableSize2()))"></button>
        @for (n of pageNumbers(referringDoctorSaleReportController.billRows, tableSize2()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage2.set(n - 1)" (keydown.enter)="tablePage2.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage2, tablePage2() + 1, pageCount(referringDoctorSaleReportController.billRows, tableSize2()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage2, pageCount(referringDoctorSaleReportController.billRows, tableSize2()) - 1, pageCount(referringDoctorSaleReportController.billRows, tableSize2()))"></button>
        <select (change)="tableSize2.set(+$any($event.target).value); tablePage2.set(0)">
          <option value="20">20</option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
      </nav>
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Net Value</th>
          </tr>
        </thead>
        <tbody>
          @for (row of pageOf(referringDoctorSaleReportController.itemRows, tablePage3(), tableSize3()); track $index) {
            <tr>
              <td>
                  {{ row.doctorName }}
              </td>
              <td>
                  {{ row.itemName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
          @if ((referringDoctorSaleReportController.itemRows ?? []).length === 0) {
            <tr>
              <td colspan="4">No records found for the selected period and filters</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td>
<!-- TODO(widget): p:dataTable facet column[0]:footer not emitted: table_facet_not_carried (content_unproven) -->
            </td>
            <td></td>
            <td>
              <span>{{ displayValues.itemTotalQuantity }}</span>
            </td>
            <td>
              <span>{{ displayValues.itemTotalNetValue }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage3, 0, pageCount(referringDoctorSaleReportController.itemRows, tableSize3()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage3, tablePage3() - 1, pageCount(referringDoctorSaleReportController.itemRows, tableSize3()))"></button>
        @for (n of pageNumbers(referringDoctorSaleReportController.itemRows, tableSize3()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage3.set(n - 1)" (keydown.enter)="tablePage3.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage3, tablePage3() + 1, pageCount(referringDoctorSaleReportController.itemRows, tableSize3()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage3, pageCount(referringDoctorSaleReportController.itemRows, tableSize3()) - 1, pageCount(referringDoctorSaleReportController.itemRows, tableSize3()))"></button>
        <select (change)="tableSize3.set(+$any($event.target).value); tablePage3.set(0)">
          <option value="20">20</option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
      </nav>
    </form>
  `,
})
export class ReferringDoctorSaleReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalSaleCount: number; totalSaleGross: number; totalSaleDiscount: number; totalSaleNet: number; totalCancelCount: number; totalCancelValue: number; totalReturnCount: number; totalReturnValue: number; totalNetValue: number; billTotalGross: number; billTotalDiscount: number; billTotalNet: number; itemTotalQuantity: number; itemTotalNetValue: number } = { totalSaleCount: 0, totalSaleGross: 0, totalSaleDiscount: 0, totalSaleNet: 0, totalCancelCount: 0, totalCancelValue: 0, totalReturnCount: 0, totalReturnValue: 0, totalNetValue: 0, billTotalGross: 0, billTotalDiscount: 0, billTotalNet: 0, itemTotalQuantity: 0, itemTotalNetValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    onlyWithoutDoctor: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected referringDoctorSaleReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; onlyWithoutDoctor: boolean | null; summaryRows: ReferringDoctorSaleReportControllerSummaryRowsView[]; billRows: ReferringDoctorSaleReportControllerBillRowsView[]; itemRows: ReferringDoctorSaleReportControllerItemRowsView[] } = { fromDate: null, toDate: null, paymentMethod: null, onlyWithoutDoctor: null, summaryRows: [], billRows: [], itemRows: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);
  protected readonly tablePage2 = signal(0);
  protected readonly tableSize2 = signal(20);
  protected readonly tablePage3 = signal(0);
  protected readonly tableSize3 = signal(20);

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
    private readonly referringDoctorSaleReportControllerApi: ReferringDoctorSaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.referringDoctorSaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.fromDate', error); },
    });
    this.referringDoctorSaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.referringDoctorSaleReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.paymentMethod', error); },
    });
    this.referringDoctorSaleReportControllerApi.getOnlyWithoutDoctor().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.onlyWithoutDoctor = value; /* TODO(read): scalar_control_not_proven: referringDoctorSaleReportController.onlyWithoutDoctor */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.onlyWithoutDoctor', error); },
    });
    this.referringDoctorSaleReportControllerApi.getSummaryRows().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.summaryRows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.summaryRows', error); },
    });
    this.referringDoctorSaleReportControllerApi.getBillRows().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.billRows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.billRows', error); },
    });
    this.referringDoctorSaleReportControllerApi.getItemRows().subscribe({
      next: (value) => { this.referringDoctorSaleReportController.itemRows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('referringDoctorSaleReportController.itemRows', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getPaymentMethods$1().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~1 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected processSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: referringDoctorSaleReportController.processSummary
    // business logic not yet extracted for processSummary — see eir::uir's module docs
    console.warn("processSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: referringDoctorSaleReportController.processBillList
    // business logic not yet extracted for processBillList — see eir::uir's module docs
    console.warn("processBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: referringDoctorSaleReportController.processItemList
    // business logic not yet extracted for processItemList — see eir::uir's module docs
    console.warn("processItemList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for referringDoctorSaleReportController.clearDepartment
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for referringDoctorSaleReportController.clearDepartment
  }
}
